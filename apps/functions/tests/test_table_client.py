"""Pagination cursor + query filter tests for the storage layer."""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
from datetime import UTC, datetime, timedelta
from threading import Lock
from unittest.mock import MagicMock

from azure.core import MatchConditions
from azure.core.exceptions import ResourceExistsError, ResourceModifiedError
from azure.data.tables import TableEntity

from models.news_item import NewsItem
from relevance import is_excluded_offer
from storage import table_client
from storage.table_client import (
    NewsStore,
    _row_key,
    decode_cursor,
    encode_cursor,
)


def test_cursor_round_trip():
    cursor = encode_cursor(year=2026, month=4, last_row_key="0123456789_abcdef12")
    assert decode_cursor(cursor) == (2026, 4, "0123456789_abcdef12")


def test_decode_cursor_rejects_garbage():
    assert decode_cursor("!!!not-valid!!!") is None
    assert decode_cursor("") is None


def test_row_key_is_monotonic_and_newer_first():
    older = datetime(2026, 1, 1, 0, 0, tzinfo=UTC)
    newer = datetime(2026, 6, 1, 0, 0, tzinfo=UTC)
    rk_older = _row_key(older, "aabbccdd")
    rk_newer = _row_key(newer, "aabbccdd")
    # Newer item has SMALLER inverted timestamp, therefore smaller RowKey
    # (lexicographic / numeric equivalent since width is fixed).
    assert rk_newer < rk_older


def test_offer_filter_is_source_specific():
    assert is_excluded_offer("heise", "heise-Angebot: iX-Workshop: Windows")
    assert is_excluded_offer("heise", "iX-Workshop: Windows")
    assert not is_excluded_offer("heise", "Microsoft reports on a workshop")
    assert not is_excluded_offer("other", "iX-Workshop: Windows")


def test_query_page_skips_existing_offers_before_limiting(monkeypatch):
    class Client:
        def __enter__(self):
            return self

        def __exit__(self, *_args):
            return False

        def query_entities(self, **_kwargs):
            return [
                {"RowKey": "1", "SourceId": "heise", "Title": "heise-Angebot: Windows"},
                {"RowKey": "2", "SourceId": "heise", "Title": "Windows security update"},
            ]

    monkeypatch.setattr(NewsStore, "_news_client", lambda _self: Client())
    page = NewsStore(connection_string="unused").query_page(limit=1)
    assert [item["RowKey"] for item in page.items] == ["2"]


def test_query_page_excludes_source_before_limit_and_across_pages(monkeypatch):
    class Client:
        def __enter__(self):
            return self

        def __exit__(self, *_args):
            return False

        def query_entities(self, **kwargs):
            start = (kwargs.get("parameters") or {}).get("rk", "")
            return [
                entity for entity in [
                    {"RowKey": "1", "SourceId": "m365-roadmap"},
                    {"RowKey": "2", "SourceId": "heise"},
                    {"RowKey": "3", "SourceId": "m365-roadmap"},
                    {"RowKey": "4", "SourceId": "msrc"},
                ] if entity["RowKey"] > start
            ]

    monkeypatch.setattr(NewsStore, "_news_client", lambda _self: Client())
    store = NewsStore("unused")
    first = store.query_page(limit=1, exclude_source_id="m365-roadmap", months_back=1)
    second = store.query_page(
        limit=1, exclude_source_id="m365-roadmap", months_back=1, cursor=first.next_cursor,
    )
    assert [item["RowKey"] for item in first.items] == ["2"]
    assert [item["RowKey"] for item in second.items] == ["4"]
    assert store.query_page(limit=1, months_back=1).items[0]["SourceId"] == "m365-roadmap"


def test_aggregate_counts_skip_old_offers_and_use_news_topics(monkeypatch):
    class Client:
        def __enter__(self):
            return self

        def __exit__(self, *_args):
            return False

        def query_entities(self, **_kwargs):
            return [
                {"SourceId": "heise", "Title": "heise-Angebot: Windows",
                 "Products": "windows", "Tags": "security", "PublishedAt": datetime.now(UTC)},
                {"SourceId": "heise", "Title": "Windows security update",
                 "Products": "windows", "Tags": "security", "PublishedAt": datetime.now(UTC)},
                {"SourceId": "other", "Title": "iX-Workshop: Windows",
                 "Products": "windows", "Tags": "", "PublishedAt": datetime.now(UTC)},
            ]

    monkeypatch.setattr(NewsStore, "_news_client", lambda _self: Client())
    store = NewsStore("unused")
    assert store.product_counts(months_back=1) == {"windows": 2}
    assert store.topic_counts(days=1) == {}


def test_aggregate_scan_limits_include_excluded_rows(monkeypatch):
    client = MagicMock()
    client.__enter__.return_value = client
    client.query_entities.return_value = iter([
        {"SourceId": "heise", "Title": "heise-Angebot: Windows", "Products": "windows"},
        {"SourceId": "other", "Title": "Windows outage", "Products": "windows"},
    ])
    monkeypatch.setattr(NewsStore, "_news_client", lambda _self: client)
    store = NewsStore("unused")
    assert store.product_counts(months_back=1, limit_per_month=1) == {}
    client.query_entities.return_value = iter([
        {"SourceId": "heise", "Title": "heise-Angebot: Windows"},
        {"SourceId": "other", "Title": "Windows outage"},
    ])
    assert store.topic_counts(days=1, limit_per_month=1) == {}


def test_topic_counts_match_serialized_headlines_across_month_boundary(monkeypatch):
    class FixedDatetime(datetime):
        @classmethod
        def now(cls, tz=None):
            return cls(2026, 5, 1, 12, 0, tzinfo=tz)

    client = MagicMock()
    client.__enter__.return_value = client
    records = {
        "2026-05": [
            {"SourceId": "heise", "Title": "iX-Workshop: Windows outage",
             "PublishedAt": FixedDatetime(2026, 5, 1, tzinfo=UTC)},
        ],
        "2026-04": [
            {"SourceId": "heise", "Title": "Microsoft says Outlook.com outage is causing sign-in failures",
             "PublishedAt": FixedDatetime(2026, 4, 30, tzinfo=UTC), "Tags": "security"},
            {"SourceId": "msrc", "Title": "CVE-2026-12345 Microsoft Edge Vulnerability",
             "PublishedAt": FixedDatetime(2026, 4, 30, tzinfo=UTC), "Tags": "security"},
        ],
    }
    client.query_entities.side_effect = lambda *, query_filter: iter(
        records[query_filter.split("'")[1]]
    )
    monkeypatch.setattr(NewsStore, "_news_client", lambda _self: client)
    monkeypatch.setattr(table_client, "datetime", FixedDatetime)
    assert NewsStore("unused").topic_counts(days=2) == {"outage": 1, "cve": 1}
    assert client.query_entities.call_count == 2


def test_upsert_many_batches_per_partition_and_deduplicates(monkeypatch):
    client = MagicMock()
    client.__enter__.return_value = client
    monkeypatch.setattr(NewsStore, "_news_client", lambda _self: client)
    items = [
        NewsItem(
            title=f"Feature {i}",
            published_at=datetime(2026, 4 if i < 101 else 5, 1, tzinfo=UTC),
            source_id="m365-roadmap",
            source_name="Roadmap",
            canonical_url=f"https://example.com/{i}",
        )
        for i in range(102)
    ]
    assert NewsStore("unused").upsert_many([*items, items[0]]) == 102
    transactions = [call.args[0] for call in client.submit_transaction.call_args_list]
    assert sorted(map(len, transactions)) == [1, 1, 100]
    for transaction in transactions:
        assert len({entity["PartitionKey"] for _, entity, _ in transaction}) == 1
        assert len({entity["RowKey"] for _, entity, _ in transaction}) == len(transaction)


def test_source_error_does_not_clear_conditional_validators(monkeypatch):
    client = MagicMock()
    client.__enter__.return_value = client
    monkeypatch.setattr(NewsStore, "_health_client", lambda _self: client)
    NewsStore("unused").record_source_health(source_id="heise", status="error")
    entity = client.upsert_entity.call_args.args[0]
    assert "ETag" not in entity
    assert "LastModified" not in entity


def test_source_lock_is_released_even_when_fetch_fails(monkeypatch):
    client = MagicMock()
    client.__enter__.return_value = client
    client.create_entity.return_value = {"etag": "created"}
    monkeypatch.setattr(NewsStore, "_health_client", lambda _self: client)
    try:
        with NewsStore("unused").source_lock("heise") as acquired:
            assert acquired
            raise RuntimeError("fetch failed")
    except RuntimeError:
        pass
    client.delete_entity.assert_called_once_with(
        partition_key="source-locks", row_key="heise", etag="created",
        match_condition=MatchConditions.IfNotModified,
    )


def test_source_lock_refuses_active_lock_and_reclaims_expired_lock(monkeypatch):
    client = MagicMock()
    client.__enter__.return_value = client
    client.create_entity.side_effect = ResourceExistsError()
    previous = TableEntity()
    previous["ExpiresAt"] = datetime.now(UTC) + timedelta(minutes=5)
    previous.metadata["etag"] = "previous"
    client.get_entity.return_value = previous
    client.update_entity.return_value = {"etag": "new"}
    monkeypatch.setattr(NewsStore, "_health_client", lambda _self: client)
    store = NewsStore("unused")
    with store.source_lock("heise") as acquired:
        assert not acquired
    client.update_entity.assert_not_called()
    previous["ExpiresAt"] = datetime.now(UTC) - timedelta(minutes=1)
    with store.source_lock("heise") as acquired:
        assert acquired
    assert client.update_entity.call_args.kwargs["etag"] == "previous"
    assert client.update_entity.call_args.kwargs["match_condition"] == MatchConditions.IfNotModified
    assert client.delete_entity.call_args.kwargs["etag"] == "new"


def test_source_lock_lost_reclaim_race_does_not_fetch_or_release(monkeypatch):
    client = MagicMock()
    client.__enter__.return_value = client
    client.create_entity.side_effect = ResourceExistsError()
    previous = TableEntity()
    previous["ExpiresAt"] = datetime.now(UTC) - timedelta(minutes=1)
    previous.metadata["etag"] = "previous"
    client.get_entity.return_value = previous
    client.update_entity.side_effect = ResourceModifiedError()
    monkeypatch.setattr(NewsStore, "_health_client", lambda _self: client)
    with NewsStore("unused").source_lock("heise") as acquired:
        assert not acquired
    client.delete_entity.assert_not_called()


def test_source_lock_excludes_parallel_attempts(monkeypatch):
    class Client:
        def __init__(self):
            self.guard = Lock()
            self.entity = None

        def __enter__(self):
            return self

        def __exit__(self, *_args):
            return False

        def create_entity(self, entity):
            with self.guard:
                if self.entity is not None:
                    raise ResourceExistsError()
                self.entity = TableEntity(entity)
                self.entity.metadata["etag"] = "lock"
                return {"etag": "lock"}

        def get_entity(self, **_kwargs):
            with self.guard:
                return self.entity

        def delete_entity(self, **kwargs):
            with self.guard:
                assert kwargs["etag"] == self.entity.metadata["etag"]
                self.entity = None

    client = Client()
    monkeypatch.setattr(NewsStore, "_health_client", lambda _self: client)
    store = NewsStore("unused")

    def try_lock(_index):
        with store.source_lock("heise") as acquired:
            return acquired

    with store.source_lock("heise") as acquired:
        assert acquired
        with ThreadPoolExecutor(max_workers=8) as pool:
            assert list(pool.map(try_lock, range(16))) == [False] * 16
    with store.source_lock("heise") as acquired:
        assert acquired
