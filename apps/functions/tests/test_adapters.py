"""Adapter smoke tests: every registered adapter must declare valid metadata."""
from __future__ import annotations

import re

import pytest

import function_app
from sources import _rss
from sources.additional_feeds import (
    DotNetBlogAdapter,
    PetriAdapter,
    PowerShellBlogAdapter,
    SecurityWeekAdapter,
)
from sources.azure_updates import AzureUpdatesAdapter
from sources.bleeping_computer import BleepingComputerAdapter
from sources.borns_it import BornsITAdapter
from sources.cisa import CISAAdvisoriesAdapter
from sources.cisa_kev import CISAKEVAdapter
from sources.github_blog import GitHubBlogAdapter
from sources.heise import HeiseAdapter
from sources.krebs import KrebsAdapter
from sources.m365_roadmap import M365RoadmapAdapter
from sources.ms_security_blog import MSSecurityBlogAdapter
from sources.msrc import MSRCAdapter
from sources.reddit_microsoft import RedditMicrosoftAdapter
from sources.reddit_sysadmin import RedditSysadminAdapter
from sources.tech_community import TechCommunityAdapter
from sources.windows_blog import WindowsBlogAdapter, WindowsITProBlogAdapter

ALL_ADAPTERS = [
    M365RoadmapAdapter,
    AzureUpdatesAdapter,
    MSRCAdapter,
    TechCommunityAdapter,
    WindowsBlogAdapter,
    WindowsITProBlogAdapter,
    MSSecurityBlogAdapter,
    GitHubBlogAdapter,
    CISAAdvisoriesAdapter,
    CISAKEVAdapter,
    BleepingComputerAdapter,
    KrebsAdapter,
    DotNetBlogAdapter,
    PowerShellBlogAdapter,
    PetriAdapter,
    SecurityWeekAdapter,
    HeiseAdapter,
    BornsITAdapter,
    RedditSysadminAdapter,
    RedditMicrosoftAdapter,
]

SOURCE_ID_RE = re.compile(r"^[a-z0-9-]+$")


def test_unique_source_ids():
    ids = [cls.source_id for cls in ALL_ADAPTERS]
    assert len(ids) == len(set(ids)), "Duplicate source_ids in registered adapters"


def test_source_id_pattern():
    for cls in ALL_ADAPTERS:
        assert SOURCE_ID_RE.match(cls.source_id), f"{cls.__name__}: bad source_id"


def test_feed_urls_look_reasonable():
    for cls in ALL_ADAPTERS:
        url = cls.feed_url
        assert url.startswith("https://"), f"{cls.__name__}: non-https feed URL"
        assert " " not in url, f"{cls.__name__}: whitespace in feed URL"


def test_source_tiers_valid():
    """Every adapter must declare a source_tier in {1, 2, 3}."""
    for cls in ALL_ADAPTERS:
        tier = getattr(cls, "source_tier", None)
        assert tier in {1, 2, 3}, f"{cls.__name__}: source_tier must be 1, 2 or 3 (got {tier!r})"


def test_community_adapters_declare_keyword_filter():
    """Tier-3 adapters for general communities must filter by title keywords."""
    community = [RedditSysadminAdapter]
    for cls in community:
        kws = getattr(cls, "title_keywords", None)
        assert kws, f"{cls.__name__}: missing title_keywords"
        assert "microsoft" in kws, f"{cls.__name__}: no 'microsoft' keyword"


def test_general_news_adapters_declare_microsoft_keyword_filter():
    """Adapters for general (non-Microsoft-first) feeds must filter by title
    keywords so PatchFlux stays Microsoft-scoped. See AGENTS.md."""
    from sources._rss import MICROSOFT_TITLE_KEYWORDS

    general_news = [
        HeiseAdapter,
        BornsITAdapter,
        BleepingComputerAdapter,
        KrebsAdapter,
        CISAAdvisoriesAdapter,
        PetriAdapter,
        SecurityWeekAdapter,
    ]
    for cls in general_news:
        kws = getattr(cls, "title_keywords", None)
        assert kws, f"{cls.__name__}: missing title_keywords"
        assert "microsoft" in kws, f"{cls.__name__}: no 'microsoft' keyword"
        # Every general-news adapter reuses the shared list (allows overrides,
        # but we expect full coverage today).
        assert set(MICROSOFT_TITLE_KEYWORDS).issubset(set(kws)), (
            f"{cls.__name__}: title_keywords missing shared Microsoft terms"
        )


@pytest.mark.parametrize(
    ("adapter_cls", "expected_titles", "tier"),
    [
        (DotNetBlogAdapter, ["Windows update", "Linux update"], 1),
        (PowerShellBlogAdapter, ["Windows update", "Linux update"], 1),
        (PetriAdapter, ["Windows update"], 2),
        (SecurityWeekAdapter, ["Windows update"], 2),
    ],
)
def test_new_feeds_filter_metadata_and_are_scheduled(monkeypatch, adapter_cls, expected_titles, tier):
    body = b"""<rss version="2.0"><channel>
      <item><title>Windows update</title><link>https://example.com/windows</link>
        <pubDate>Fri, 11 Dec 2026 10:00:00 GMT</pubDate>
        <description>Must not be stored</description></item>
      <item><title>Linux update</title><link>https://example.com/linux</link>
        <pubDate>Fri, 11 Dec 2026 09:00:00 GMT</pubDate></item>
    </channel></rss>"""
    monkeypatch.setattr(_rss, "fetch_feed", lambda *_args, **_kwargs: (200, '"tag"', "date", body, None))
    adapter = adapter_cls()
    result = adapter.fetch(user_agent="PatchFlux test")
    assert [item.title for item in result.items] == expected_titles
    assert all(item.source_tier == tier and "Must not be stored" not in item.model_dump_json()
               for item in result.items)
    assert adapter.source_id in function_app.MID_FREQ_SOURCES
    assert adapter.source_id in {configured.source_id for configured in function_app._all_adapters()}


def test_petri_conditional_get_prefers_last_modified(monkeypatch):
    calls = []

    def fetch(_url, **kwargs):
        calls.append(kwargs)
        return (304, None, None, b"", None)

    monkeypatch.setattr(_rss, "fetch_feed", fetch)
    adapter = PetriAdapter()
    result = adapter.fetch(user_agent="PatchFlux test", etag='"tag"', last_modified="date")
    assert result.status == "not_modified"
    assert calls[-1]["etag"] is None
    assert calls[-1]["last_modified"] == "date"
    assert calls[-1]["user_agent"] == "PatchFlux test"
    adapter.fetch(user_agent="PatchFlux test", etag='"tag"')
    assert calls[-1]["etag"] == '"tag"'
