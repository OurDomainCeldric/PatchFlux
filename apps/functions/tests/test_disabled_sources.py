from __future__ import annotations

from contextlib import contextmanager
from datetime import UTC, datetime, timedelta

import function_app
from function_app import DISABLED_SOURCE_IDS, _all_adapters, _is_enabled_source_id
from sources.base import SourceFetchResult


def test_disabled_sources_are_not_enabled() -> None:
    assert "reddit-microsoft" in DISABLED_SOURCE_IDS
    assert "reddit-sysadmin" in DISABLED_SOURCE_IDS
    assert not _is_enabled_source_id("reddit-microsoft")
    assert not _is_enabled_source_id("reddit-sysadmin")


def test_disabled_sources_are_excluded_from_active_adapters() -> None:
    active_ids = {adapter.source_id for adapter in _all_adapters()}
    assert "reddit-microsoft" not in active_ids
    assert "reddit-sysadmin" not in active_ids
    assert "msrc" in active_ids


def test_ingest_honours_persisted_source_backoff(monkeypatch) -> None:
    class Store:
        def ensure_tables(self):
            pass

        @contextmanager
        def source_lock(self, _source_id):
            yield True

        def get_source_health(self, _source_id):
            return {"NextFetchAt": datetime.now(UTC) + timedelta(hours=1)}

    class Adapter:
        source_id = "heise"

        def fetch(self, **_kwargs):
            raise AssertionError("A source in backoff must not be fetched")

    monkeypatch.setattr(function_app, "_store", lambda: Store())
    monkeypatch.setattr(function_app, "_adapters_matching", lambda _ids: [Adapter()])
    monkeypatch.setattr(function_app, "build_gate", lambda **_kwargs: None)
    result = function_app._run_ingest({"heise"})
    assert result["written"] == {"heise": 0}
    assert "heise" in result["skipped_until"]


def test_ingest_reports_a_source_already_in_progress(monkeypatch) -> None:
    class Store:
        def ensure_tables(self):
            pass

        @contextmanager
        def source_lock(self, _source_id):
            yield False

    class Adapter:
        source_id = "heise"

        def fetch(self, **_kwargs):
            raise AssertionError("A locked source must not be fetched")

    monkeypatch.setattr(function_app, "_store", lambda: Store())
    monkeypatch.setattr(function_app, "_adapters_matching", lambda _ids: [Adapter()])
    monkeypatch.setattr(function_app, "build_gate", lambda **_kwargs: None)
    result = function_app._run_ingest({"heise"})
    assert result["skipped_busy"] == ["heise"]


def test_source_backoff_respects_retry_after_and_resets() -> None:
    now = datetime(2026, 4, 27, 12, tzinfo=UTC)
    result = SourceFetchResult(
        source_id="heise", status="error", error="HTTP 429",
        retry_after=now + timedelta(hours=3),
    )
    errors, retry_at = function_app._source_backoff(result, 0, now)
    assert errors == 1
    assert retry_at == now + timedelta(hours=3)
    assert function_app._source_backoff(SourceFetchResult(source_id="heise"), errors, now) == (0, None)
