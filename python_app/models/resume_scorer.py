"""Resume scoring engine — weighted multi-factor scoring."""

import re
from dataclasses import dataclass

from nlp.skill_extractor import Skill


@dataclass
class ScoreBreakdown:
    label: str
    weight: int
    score: float
    max_score: float


@dataclass
class ResumeScore:
    total: int
    breakdown: list[ScoreBreakdown]


def score_resume(
    matched_skills: list[Skill],
    missing_skills: list[Skill],
    jd_skills: list[Skill],
    resume_skills: list[Skill],
    resume_text: str,
    sections: dict,
    contact_info: dict,
) -> ResumeScore:
    """Compute weighted resume score out of 100."""
    skill_match = _score_skill_match(matched_skills, jd_skills)
    experience = _score_experience(resume_text, sections)
    education = _score_education(resume_text, sections)
    projects = _score_projects(resume_text, sections, contact_info)
    formatting = _score_formatting(resume_text, sections, contact_info)

    breakdown = [
        ScoreBreakdown("Skill Match", 40, skill_match, 40),
        ScoreBreakdown("Experience", 20, experience, 20),
        ScoreBreakdown("Education", 15, education, 15),
        ScoreBreakdown("Projects", 15, projects, 15),
        ScoreBreakdown("Formatting", 10, formatting, 10),
    ]

    total = max(0, min(100, round(sum(b.score for b in breakdown))))
    return ResumeScore(total=total, breakdown=breakdown)


def _score_skill_match(matched, jd_skills) -> float:
    total = len(jd_skills)
    if total == 0:
        return 20.0
    return round((len(matched) / total) * 40)


def _score_experience(resume_text, sections) -> float:
    score = 0.0
    if sections.get("experience"):
        score += 12

    years_match = re.search(
        r"(\d+)\+?\s*(?:years?|yrs?)\s+(?:of\s+)?(?:experience|exp|professional)",
        resume_text,
        re.IGNORECASE,
    )
    if years_match:
        years = int(years_match.group(1))
        if years >= 5:
            score += 8
        elif years >= 3:
            score += 6
        elif years >= 1:
            score += 4
        else:
            score += 2
    else:
        score += 4

    verbs = re.findall(
        r"\b(developed|built|led|managed|designed|implemented|improved|"
        r"launched|created|optimized|delivered|achieved|increased|reduced|automated)\b",
        resume_text,
        re.IGNORECASE,
    )
    score += min(4, len(verbs) // 3)
    return min(20, score)


def _score_education(resume_text, sections) -> float:
    score = 0.0
    if sections.get("education"):
        score += 8

    degrees = re.findall(
        r"\b(bachelor|master|phd|b\.?sc|m\.?sc|b\.?tech|m\.?tech|b\.?e|m\.?e|doctorate)\b",
        resume_text,
        re.IGNORECASE,
    )
    if degrees:
        unique = {d.lower().replace(".", "") for d in degrees}
        if "phd" in unique or "doctorate" in unique:
            score += 7
        elif "master" in unique or "msc" in unique or "mtech" in unique or "me" in unique:
            score += 5
        else:
            score += 4

    if re.search(r"\b(gpa|grade)\s*[:.]?\s*\d(?:\.\d+)?\b", resume_text, re.IGNORECASE):
        score += 2

    return min(15, score)


def _score_projects(resume_text, sections, contact_info) -> float:
    score = 0.0
    if sections.get("projects"):
        score += 8

    indicators = re.findall(
        r"\b(project|projects|portfolio|built|developed|github)\b",
        resume_text,
        re.IGNORECASE,
    )
    score += min(7, len(indicators) // 2)

    if contact_info.get("github"):
        score += 3

    return min(15, score)


def _score_formatting(resume_text, sections, contact_info) -> float:
    score = 6.0
    if sections.get("summary"):
        score += 1
    if sections.get("skills"):
        score += 1
    if contact_info.get("email") and contact_info.get("phone"):
        score += 1
    if contact_info.get("linkedin"):
        score += 1

    word_count = len(resume_text.split())
    if 300 <= word_count <= 800:
        score += 1

    return min(10, score)
