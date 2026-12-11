from __future__ import annotations

from datetime import UTC, datetime, timedelta

from sources import _rss


def test_heise_promotional_workshops_are_not_ingested() -> None:
    body = b"""<?xml version="1.0"?>
<rss version="2.0"><channel>
  <item>
    <title>heise-Angebot: iX-Workshop: Microsoft 365 Copilot</title>
    <link>https://example.com/offer</link>
    <pubDate>Mon, 27 Apr 2026 12:00:00 GMT</pubDate>
  </item>
  <item>
    <title>Microsoft reports on a security workshop</title>
    <link>https://example.com/article</link>
    <pubDate>Mon, 27 Apr 2026 12:00:00 GMT</pubDate>
  </item>
</channel></rss>"""
    items = _rss.parse_feed_to_items(
        body,
        source_id="heise",
        source_name="heise online",
        title_keywords=_rss.MICROSOFT_TITLE_KEYWORDS,
    )
    assert [item.title for item in items] == ["Microsoft reports on a security workshop"]


def test_fetch_and_parse_retries_fallback_after_403(monkeypatch) -> None:
    published = datetime(2026, 4, 27, 12, 0, tzinfo=UTC)
    calls: list[str] = []

    def fake_fetch_feed(  # noqa: ANN001
        url,
        *,
        user_agent,
        etag=None,
        last_modified=None,
        timeout=20.0,
    ):
        calls.append(url)
        if "old.reddit.com" not in url:
            return (403, None, None, b"", None)
        body = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <item>
      <title>Windows admins discuss patching</title>
      <link>https://example.com/post</link>
      <pubDate>{published.strftime("%a, %d %b %Y %H:%M:%S +0000")}</pubDate>
    </item>
  </channel>
</rss>
""".encode()
        return (200, "etag-2", "Mon, 27 Apr 2026 12:00:00 GMT", body, None)

    monkeypatch.setattr(_rss, "fetch_feed", fake_fetch_feed)

    result = _rss.fetch_and_parse(
        url="https://www.reddit.com/r/microsoft/new.rss?limit=50",
        fallback_urls=("https://old.reddit.com/r/microsoft/new.rss?limit=50",),
        source_id="reddit-microsoft",
        source_name="r/microsoft",
        user_agent="PatchFlux/1.0",
        default_language="en",
    )

    assert calls == [
        "https://www.reddit.com/r/microsoft/new.rss?limit=50",
        "https://old.reddit.com/r/microsoft/new.rss?limit=50",
    ]
    assert result.status == "ok"
    assert result.error is None
    assert result.etag == "etag-2"
    assert len(result.items) == 1
    assert result.items[0].source_id == "reddit-microsoft"


def test_retry_after_parses_seconds_and_http_date() -> None:
    now = datetime(2026, 4, 27, 12, 0, tzinfo=UTC)
    assert _rss.parse_retry_after("90", now=now) == now + timedelta(seconds=90)
    assert _rss.parse_retry_after("Mon, 27 Apr 2026 12:10:00 GMT", now=now) == now + timedelta(minutes=10)
    assert _rss.parse_retry_after("invalid", now=now) is None


def test_rate_limit_retains_retry_after(monkeypatch) -> None:
    monkeypatch.setattr(
        _rss, "fetch_feed", lambda *_args, **_kwargs: (429, None, None, b"", "3600")
    )
    before = datetime.now(UTC)
    result = _rss.fetch_and_parse(
        url="https://example.com/feed",
        source_id="heise",
        source_name="heise",
        user_agent="PatchFlux",
    )
    assert result.status == "error"
    assert result.retry_after is not None
    assert result.retry_after >= before + timedelta(hours=1)
