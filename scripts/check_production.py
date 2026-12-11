"""Check the public PatchFlux API without storing publisher content."""

from __future__ import annotations

import json
import sys
import time
import xml.etree.ElementTree as ET
from collections.abc import Callable
from http.client import HTTPException
from urllib.request import Request, urlopen

BASE_URL = "https://www.patchflux.de"
MAX_RESPONSE_BYTES = 2 * 1024 * 1024


def _json_object(body: bytes) -> dict:
    value = json.loads(body)
    if not isinstance(value, dict):
        raise TypeError("expected a JSON object")
    return value


def _health(body: bytes) -> None:
    data = _json_object(body)
    if data.get("status") != "ok" or data.get("storage") is not True:
        raise ValueError("health is not ok or storage is unavailable")


def _items(body: bytes) -> None:
    if not isinstance(_json_object(body).get("items"), list):
        raise TypeError("items is not a list")


def _sources(body: bytes) -> None:
    sources = _json_object(body).get("sources")
    if not isinstance(sources, list) or not sources:
        raise ValueError("sources is empty or not a list")
    if any(not isinstance(item, dict) or not item.get("sourceId") or not item.get("state") for item in sources):
        raise ValueError("a source is missing its identifier or state")


def _rss(body: bytes) -> None:
    if ET.fromstring(body).tag != "rss":
        raise ValueError("expected an RSS feed")


CHECKS: tuple[tuple[str, Callable[[bytes], None]], ...] = (
    ("/api/health", _health),
    ("/api/sources", _sources),
    ("/api/news?limit=1", _items),
    ("/api/hot", _items),
    ("/api/feed.xml", _rss),
)


def check(path: str, validate: Callable[[bytes], None], *, attempts: int = 3) -> bool:
    request = Request(
        BASE_URL + path,
        headers={"User-Agent": "PatchFlux-Monitor/1.0", "Cache-Control": "no-cache"},
    )
    for attempt in range(attempts):
        try:
            with urlopen(request, timeout=20) as response:
                body = response.read(MAX_RESPONSE_BYTES + 1)
            if len(body) > MAX_RESPONSE_BYTES:
                raise ValueError("response exceeds size limit")
            validate(body)
            print(f"OK {path}")
            return True
        except (OSError, HTTPException, TypeError, ValueError, ET.ParseError) as exc:
            if attempt + 1 == attempts:
                print(f"FAIL {path}: {type(exc).__name__}: {exc}", file=sys.stderr)
                return False
            time.sleep(5)
    raise ValueError("attempts must be positive")


def main() -> int:
    results = [check(path, validate) for path, validate in CHECKS]
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
