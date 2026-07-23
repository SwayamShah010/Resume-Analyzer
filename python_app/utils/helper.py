"""Helper functions for contact info and section detection."""

import re

from utils.constants import (
    EMAIL_RE, PHONE_RE, LINKEDIN_RE, GITHUB_RE, SECTION_PATTERNS,
)


def extract_contact_info(text: str) -> dict:
    """Extract email, phone, LinkedIn, GitHub from text."""
    email = re.search(EMAIL_RE, text)
    phone = re.search(PHONE_RE, text)
    linkedin = re.search(LINKEDIN_RE, text, re.IGNORECASE)
    github = re.search(GITHUB_RE, text, re.IGNORECASE)

    return {
        "email": email.group(0) if email else None,
        "phone": phone.group(0).strip() if phone else None,
        "linkedin": linkedin.group(0) if linkedin else None,
        "github": github.group(0) if github else None,
    }


def detect_sections(text: str) -> dict:
    """Detect resume sections from text."""
    sections = {}
    for key, patterns in SECTION_PATTERNS.items():
        sections[key] = any(re.search(p, text, re.IGNORECASE) for p in patterns)
    return sections


def get_word_count(text: str) -> int:
    """Count words in text."""
    return len(text.split())
