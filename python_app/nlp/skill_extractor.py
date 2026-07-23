"""Skill extraction using a database and phrase matching."""

import csv
import os
import re
from dataclasses import dataclass


@dataclass
class Skill:
    name: str
    category: str
    aliases: list[str]


def _load_skills() -> list[Skill]:
    """Load skills from CSV data file."""
    path = os.path.join(os.path.dirname(__file__), "..", "data", "skills.csv")
    skills: list[Skill] = []
    with open(path, encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            name = row["name"].strip()
            category = row["category"].strip()
            aliases_raw = row.get("aliases", "")
            aliases = [a.strip() for a in aliases_raw.split(";") if a.strip()]
            if name:
                skills.append(Skill(name=name, category=category, aliases=aliases))
    return skills


SKILLS = _load_skills()

_SKILL_MAP: dict[str, Skill] = {}
for _s in SKILLS:
    _SKILL_MAP[_s.name.lower()] = _s
    for _a in _s.aliases:
        _SKILL_MAP[_a.lower()] = _s


def _build_pattern(term: str) -> re.Pattern:
    """Build a word-boundary regex for a skill term."""
    escaped = re.escape(term)
    return re.compile(r"(^|[^a-z0-9])" + escaped + r"([^a-z0-9]|$)", re.IGNORECASE)


_SKILL_PATTERNS: list[tuple[Skill, re.Pattern]] = []
for _s in SKILLS:
    for _term in [_s.name, *_s.aliases]:
        _SKILL_PATTERNS.append((_s, _build_pattern(_term)))


def extract_skills(text: str) -> list[Skill]:
    """Extract skills from text using phrase matching against the database."""
    lower = f" {text.lower()} "
    found: dict[str, Skill] = {}

    for skill, pattern in _SKILL_PATTERNS:
        if skill.name in found:
            continue
        if pattern.search(lower):
            found[skill.name] = skill

    return list(found.values())


def find_skill(name: str) -> Skill | None:
    """Look up a skill by name or alias."""
    return _SKILL_MAP.get(name.lower())
