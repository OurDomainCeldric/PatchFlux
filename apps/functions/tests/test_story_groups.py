from __future__ import annotations

import json
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from datetime import UTC, datetime, timedelta
from threading import Lock
from types import SimpleNamespace
from unittest.mock import MagicMock

import azure.functions as func
import pytest
from azure.core.exceptions import ResourceExistsError, ResourceModifiedError, ResourceNotFoundError
from azure.data.tables import TableEntity

import function_app
from ai.story_groups import (
    MAX_INPUT_BYTES,
    fingerprint,
    parse_groups,
    prepare_items,
    preserve_group_ids,
    verified_group_ids,
)
from storage.table_client import NewsStore, QueryPage


def _items():
    return prepare_items([
        {"id": "a", "title": ".NET security issue", "sourceName": "A", "publishedAt": "2026-12-11"},
        {"id": "b", "title": ".NET Sicherheitslücke", "sourceName": "B", "publishedAt": "2026-12-11"},
        {"id": "c", "title": "Windows update", "sourceName": "C", "publishedAt": "2026-12-11"},
    ])


def _group(ids):
    return {"itemIds": ids, "titleDe": ".NET-Sicherheitslücke", "titleEn": ".NET security issue"}


def test_prompt_is_bounded_and_contains_only_headline_metadata():
    raw = [{"id": str(i), "title": "ä" * 300, "sourceName": "source", "body": "secret"}
           for i in range(100)]
    items = prepare_items(raw)
    encoded = json.dumps(items, ensure_ascii=False).encode("utf-8")
    assert len(encoded) <= MAX_INPUT_BYTES
    assert len(items) < 80
    assert b"secret" not in encoded


def test_valid_groups_keep_ids_stable_when_members_join():
    items = _items()
    before = parse_groups(json.dumps({"groups": [_group(["a", "b"])]}), items)
    after = parse_groups(json.dumps({"groups": [_group(["a", "b", "c"])]}), items)
    preserve_group_ids(after, before)
    assert after[0]["id"] == before[0]["id"]
    assert after[0]["itemIds"] == ["a", "b", "c"]
    assert fingerprint(items) == fingerprint(items)


def test_aliases_resolve_to_original_ids_and_reject_unknown_ids():
    items = _items()
    aliases = [{**item, "id": f"h{index:02d}"} for index, item in enumerate(items)]
    item_ids = {alias["id"]: item["id"] for alias, item in zip(aliases, items, strict=True)}
    original = parse_groups(json.dumps({"groups": [_group(["a", "b"])]}), items)
    resolved = parse_groups(json.dumps({"groups": [_group(["h00", "h01"])]}), aliases, item_ids)
    assert resolved == original
    with pytest.raises(ValueError):
        parse_groups(json.dumps({"groups": [_group(["h00", "h99"])]}), aliases, item_ids)


def test_distinct_cves_cannot_be_grouped_but_matching_cves_can(caplog):
    items = prepare_items([
        {"id": "a", "title": "Exchange CVE-2026-12345"},
        {"id": "b", "title": "Exchange CVE-2026-99999"},
        {"id": "c", "title": "IIS CVE-2026-11111"},
        {"id": "d", "title": "IIS cve-2026-11111 emergency patch"},
    ])
    groups = parse_groups(json.dumps({"groups": [_group(["a", "b"]), _group(["c", "d"])]}), items)
    assert [group["itemIds"] for group in groups] == [["c", "d"]]
    assert "Discarded story group containing 2 distinct CVE identifiers" in caplog.text


def test_verification_requires_exact_boolean_result_for_every_group():
    assert verified_group_ids(json.dumps({"results": [
        {"id": "g00", "sameEvent": True}, {"id": "g01", "sameEvent": False},
    ]}), {"g00", "g01"}) == {"g00"}
    for results in (
        [{"id": "g00", "sameEvent": True}],
        [{"id": "g00", "sameEvent": True}, {"id": "g00", "sameEvent": False}],
        [{"id": "g00", "sameEvent": "true"}, {"id": "g01", "sameEvent": False}],
        [{"id": "g00", "sameEvent": True}, {"id": "g99", "sameEvent": True}],
    ):
        with pytest.raises(ValueError):
            verified_group_ids(json.dumps({"results": results}), {"g00", "g01"})


@pytest.mark.parametrize("groups", [
    [_group(["a", "missing"])],
    [_group(["a", "a"])],
    [_group(["a", "b"]), _group(["b", "c"])],
    [_group(["a"])],
    [{"itemIds": ["a", "b"], "titleDe": "x" * 91, "titleEn": "ok"}],
])
def test_invalid_model_groups_are_rejected(groups):
    with pytest.raises(ValueError):
        parse_groups(json.dumps({"groups": groups}), _items())


def test_atomic_budget_reservation_retries_conflicts_and_stops_at_limit(monkeypatch):
    client = MagicMock()
    client.__enter__.return_value = client
    entity = TableEntity({"PartitionKey": "story-group-budget", "RowKey": "2026-12", "Calls": 1})
    entity.metadata["etag"] = "v1"
    client.get_entity.side_effect = [ResourceNotFoundError(), entity, entity]
    client.create_entity.side_effect = ResourceExistsError()
    client.update_entity.side_effect = [ResourceModifiedError(), None]
    monkeypatch.setattr(NewsStore, "_health_client", lambda _self: client)
    store = NewsStore("unused")
    assert store.reserve_story_group_call(3, datetime(2026, 12, 1, tzinfo=UTC))
    assert client.update_entity.call_args.kwargs["etag"] == "v1"
    entity["Calls"] = 3
    client.get_entity.side_effect = None
    client.get_entity.return_value = entity
    assert not store.reserve_story_group_call(3, datetime(2026, 12, 1, tzinfo=UTC))
    assert not store.reserve_story_group_call(0, datetime(2026, 12, 1, tzinfo=UTC))


def test_parallel_reservations_cannot_exceed_budget(monkeypatch):
    class Client:
        def __init__(self):
            self.guard = Lock()
            self.calls = 0
            self.version = 0

        def __enter__(self):
            return self

        def __exit__(self, *_args):
            return False

        def get_entity(self, **_kwargs):
            with self.guard:
                if not self.version:
                    raise ResourceNotFoundError()
                entity = TableEntity({
                    "PartitionKey": "story-group-budget", "RowKey": "2026-12", "Calls": self.calls,
                })
                entity.metadata["etag"] = str(self.version)
                return entity

        def create_entity(self, entity):
            with self.guard:
                if self.version:
                    raise ResourceExistsError()
                self.calls, self.version = entity["Calls"], 1

        def update_entity(self, entity, *, etag, **_kwargs):
            with self.guard:
                if etag != str(self.version):
                    raise ResourceModifiedError()
                self.calls = entity["Calls"]
                self.version += 1

    client = Client()
    monkeypatch.setattr(NewsStore, "_health_client", lambda _self: client)
    store = NewsStore("unused")
    now = datetime(2026, 12, 1, tzinfo=UTC)
    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(lambda _i: store.reserve_story_group_call(5, now), range(30)))
    assert sum(results) == 5
    assert client.calls == 5


def test_story_groups_api_hides_expired_snapshot(monkeypatch):
    store = MagicMock()
    store.get_story_groups.return_value = {
        "Groups": json.dumps([_group(["a", "b"])]),
        "UpdatedAt": datetime.now(UTC) - timedelta(days=9),
    }
    monkeypatch.setattr(function_app, "_store", lambda: store)
    req = func.HttpRequest(method="GET", url="/api/story-groups", body=b"")
    assert json.loads(function_app.api_story_groups(req).get_body()) == {"groups": []}
    store.get_story_groups.return_value["UpdatedAt"] = datetime.now(UTC)
    assert len(json.loads(function_app.api_story_groups(req).get_body())["groups"]) == 1


def test_background_run_uses_only_metadata_and_skips_unchanged(monkeypatch):
    import openai

    settings = SimpleNamespace(
        story_groups_enabled=True, ai_endpoint="https://example.com", ai_api_key="test",
        ai_deployment="deployment", ai_model="gpt-4o-mini", ai_api_version="2024-10-21",
    )
    now = datetime.now(UTC)
    entities = [
        {"RowKey": "a", "Title": ".NET security issue", "SourceName": "A", "SourceId": "a",
         "PublishedAt": now, "SourceTier": 2},
        {"RowKey": "b", "Title": ".NET Sicherheitslücke", "SourceName": "B", "SourceId": "b",
         "PublishedAt": now, "SourceTier": 2},
    ]
    store = MagicMock()

    @contextmanager
    def lock(_name):
        yield True

    store.source_lock.side_effect = lock
    store.query_page.return_value = QueryPage(entities, None)
    store.get_story_groups.return_value = None
    store.reserve_story_group_call.return_value = True
    client = MagicMock()
    grouping_response = SimpleNamespace(
        choices=[SimpleNamespace(finish_reason="stop", message=SimpleNamespace(
            content=json.dumps({"groups": [_group(["h00", "h01"])]}),
        ))],
    )
    verification_response = SimpleNamespace(
        choices=[SimpleNamespace(finish_reason="stop", message=SimpleNamespace(
            content=json.dumps({"results": [{"id": "g00", "sameEvent": True}]}),
        ))],
    )
    client.chat.completions.create.side_effect = [grouping_response, verification_response]
    monkeypatch.setattr(function_app, "get_settings", lambda: settings)
    monkeypatch.setattr(function_app, "_store", lambda: store)
    monkeypatch.setattr(openai, "AzureOpenAI", lambda **_kwargs: client)

    function_app._run_story_grouping()
    assert store.query_page.call_args.kwargs["exclude_source_id"] == "m365-roadmap"
    digest, groups = store.save_story_groups.call_args.args
    assert groups[0]["itemIds"] == ["a", "b"]
    request = client.chat.completions.create.call_args_list[0].kwargs
    assert request["max_tokens"] == 1600
    assert "CanonicalUrl" not in request["messages"][1]["content"]
    assert [item["id"] for item in json.loads(request["messages"][1]["content"])] == ["h00", "h01"]
    store.get_story_groups.return_value = {"Fingerprint": digest, "Groups": json.dumps(groups)}
    function_app._run_story_grouping()
    assert client.chat.completions.create.call_count == 2
    assert store.reserve_story_group_call.call_count == 2

    store.get_story_groups.return_value = None
    store.reserve_story_group_call.return_value = False
    function_app._run_story_grouping()
    assert client.chat.completions.create.call_count == 2

    store.reserve_story_group_call.return_value = True
    grouping_response.choices[0].message.content = '{"groups": [{"itemIds": ["a", "missing"]}]}'
    client.chat.completions.create.side_effect = [grouping_response]
    with pytest.raises(ValueError):
        function_app._run_story_grouping()
    assert store.save_story_groups.call_count == 1

    grouping_response.choices[0].message.content = json.dumps({"groups": [_group(["h00", "h01"])]})
    client.chat.completions.create.side_effect = [grouping_response]
    store.reserve_story_group_call.side_effect = [True, False]
    function_app._run_story_grouping()
    assert store.save_story_groups.call_count == 1

    store.reserve_story_group_call.side_effect = None
    verification_response.choices[0].message.content = '{"results": []}'
    client.chat.completions.create.side_effect = [grouping_response, verification_response]
    with pytest.raises(ValueError):
        function_app._run_story_grouping()
    assert store.save_story_groups.call_count == 1

    verification_response.choices[0].message.content = '{"results": [{"id": "g00", "sameEvent": false}]}'
    client.chat.completions.create.side_effect = [grouping_response, verification_response]
    function_app._run_story_grouping()
    assert store.save_story_groups.call_args.args[1] == []
