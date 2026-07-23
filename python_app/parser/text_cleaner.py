"""Text cleaning and normalization utilities."""

import re


def clean_text(text: str) -> str:
    """Clean and normalize raw extracted text."""
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def normalize_whitespace(text: str) -> str:
    """Collapse multiple whitespace characters into single spaces."""
    return re.sub(r"\s+", " ", text).strip()


def remove_punctuation(text: str) -> str:
    """Remove punctuation except hyphens, plus signs, and dots in technical terms."""
    text = re.sub(r"[^a-zA-Z0-9+#.\s-]", " ", text)
    return text.strip()
