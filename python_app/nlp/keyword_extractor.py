"""Keyword extraction using frequency analysis."""

import re
from collections import Counter

from nlp.preprocessing import STOPWORDS


def extract_keywords(text: str, limit: int = 25) -> list[tuple[str, int]]:
    """Extract top keywords with frequencies from text.

    Returns:
        List of (keyword, count) tuples sorted by frequency.
    """
    tokens = re.findall(r"[a-zA-Z0-9+#.\-]+", text.lower())
    tokens = [t for t in tokens if len(t) > 1 and t not in STOPWORDS]

    counter = Counter(tokens)
    return counter.most_common(limit)


def extract_keywords_list(text: str, limit: int = 25) -> list[str]:
    """Extract top keywords as a simple list of strings."""
    return [kw for kw, _ in extract_keywords(text, limit)]


def extract_bigrams(text: str, limit: int = 15) -> list[tuple[str, int]]:
    """Extract frequent two-word phrases from text."""
    tokens = re.findall(r"[a-zA-Z0-9+#.\-]+", text.lower())
    tokens = [t for t in tokens if len(t) > 1 and t not in STOPWORDS]

    bigrams = [f"{tokens[i]} {tokens[i + 1]}" for i in range(len(tokens) - 1)]
    counter = Counter(bigrams)
    return [(bg, c) for bg, c in counter.most_common(limit) if c > 1]
