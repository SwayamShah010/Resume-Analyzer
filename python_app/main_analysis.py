"""Main analysis pipeline — orchestrates all modules into one result."""

from dataclasses import asdict

from models.skill_matcher import match_skills
from models.resume_scorer import score_resume
from models.ats_score import check_ats
from models.suggestion_engine import generate_suggestions
from nlp.keyword_extractor import extract_keywords_list
from utils.helper import extract_contact_info, detect_sections, get_word_count
from utils.constants import CATEGORY_ORDER


def build_category_stats(matched, jd_skills) -> list[dict]:
    """Build per-category match statistics."""
    stats = {cat: {"category": cat, "matched": 0, "total": 0} for cat in CATEGORY_ORDER}

    for skill in jd_skills:
        if skill.category in stats:
            stats[skill.category]["total"] += 1

    matched_names = {s.name for s in matched}
    for skill in jd_skills:
        if skill.name in matched_names and skill.category in stats:
            stats[skill.category]["matched"] += 1

    return [v for v in stats.values() if v["total"] > 0]


def run_analysis(resume_text: str, job_description: str, file_type: str) -> dict:
    """Run the complete analysis pipeline.

    Returns a dict with all results for the UI.
    """
    contact_info = extract_contact_info(resume_text)
    sections = detect_sections(resume_text)

    skill_result = match_skills(resume_text, job_description)
    matched = skill_result["matched"]
    missing = skill_result["missing"]
    jd_skills = skill_result["jd_skills"]
    resume_skills = skill_result["resume_skills"]

    resume_score = score_resume(
        matched, missing, jd_skills, resume_skills,
        resume_text, sections, contact_info,
    )

    ats_result = check_ats(resume_text, sections, contact_info, file_type)

    match_rate = len(matched) / len(jd_skills) if jd_skills else 0

    suggestions = generate_suggestions(
        missing, resume_score, ats_result, sections,
        contact_info, resume_text, match_rate,
    )

    jd_keywords = extract_keywords_list(job_description, 20)
    resume_keywords = extract_keywords_list(resume_text, 20)
    category_stats = build_category_stats(matched, jd_skills)

    return {
        "resume_score": resume_score,
        "ats_check": ats_result,
        "matched_skills": matched,
        "missing_skills": missing,
        "found_skills": resume_skills,
        "jd_skills": jd_skills,
        "jd_keywords": jd_keywords,
        "resume_keywords": resume_keywords,
        "category_stats": category_stats,
        "suggestions": suggestions,
        "match_rate": match_rate,
        "contact_info": contact_info,
        "sections": sections,
        "word_count": get_word_count(resume_text),
    }
