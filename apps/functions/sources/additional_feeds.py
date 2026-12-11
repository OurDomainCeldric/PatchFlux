"""Additional vendor and editorial RSS feeds."""
from __future__ import annotations

from sources._rss import MICROSOFT_TITLE_KEYWORDS, fetch_and_parse
from sources.base import SourceAdapter, SourceFetchResult


class _RSSAdapter(SourceAdapter):
    title_keywords: tuple[str, ...] | None = None
    prefer_last_modified = False

    def fetch(
        self,
        *,
        user_agent: str,
        etag: str | None = None,
        last_modified: str | None = None,
    ) -> SourceFetchResult:
        # Petri responds with 200 to If-None-Match even for unchanged content.
        if self.prefer_last_modified and last_modified:
            etag = None
        return fetch_and_parse(
            url=self.feed_url,
            source_id=self.source_id,
            source_name=self.source_name,
            source_tier=self.source_tier,
            user_agent=user_agent,
            etag=etag,
            last_modified=last_modified,
            default_language="en",
            title_keywords=self.title_keywords,
        )


class DotNetBlogAdapter(_RSSAdapter):
    source_id = "dotnet-blog"
    source_name = ".NET Blog"
    source_tier = 1
    feed_url = "https://devblogs.microsoft.com/dotnet/feed/"


class PowerShellBlogAdapter(_RSSAdapter):
    source_id = "powershell-blog"
    source_name = "PowerShell Team"
    source_tier = 1
    feed_url = "https://devblogs.microsoft.com/powershell/feed/"


class PetriAdapter(_RSSAdapter):
    source_id = "petri"
    source_name = "Petri IT Knowledgebase"
    source_tier = 2
    feed_url = "https://petri.com/feed/"
    title_keywords = MICROSOFT_TITLE_KEYWORDS
    prefer_last_modified = True


class SecurityWeekAdapter(_RSSAdapter):
    source_id = "securityweek"
    source_name = "SecurityWeek"
    source_tier = 2
    feed_url = "https://www.securityweek.com/feed/"
    title_keywords = MICROSOFT_TITLE_KEYWORDS
