"""Conservative source-specific exclusions for promotional feed entries."""
from __future__ import annotations

import re

_HEISE_OFFER = re.compile(r"^\s*heise[\s-]+angebot\s*:", re.IGNORECASE)
_HEISE_WORKSHOP = re.compile(r"^\s*ix[\s-]+workshop\s*:", re.IGNORECASE)


def is_excluded_offer(source_id: str, title: str) -> bool:
    """Exclude clearly labelled Heise offers, not articles about workshops."""
    return source_id == "heise" and bool(
        _HEISE_OFFER.search(title) or _HEISE_WORKSHOP.search(title)
    )
