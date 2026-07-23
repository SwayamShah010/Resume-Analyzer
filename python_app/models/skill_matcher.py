"""Skill matching engine — compares resume skills against JD skills."""

from nlp.skill_extractor import extract_skills, Skill


def match_skills(resume_text: str, job_description: str) -> dict:
    """Match skills between resume and job description.

    Returns:
        Dict with matched, missing, jd_skills, resume_skills lists.
    """
    resume_skills = extract_skills(resume_text)
    jd_skills = extract_skills(job_description)

    resume_names = {s.name for s in resume_skills}
    matched = [s for s in jd_skills if s.name in resume_names]
    missing = [s for s in jd_skills if s.name not in resume_names]

    return {
        "matched": matched,
        "missing": missing,
        "jd_skills": jd_skills,
        "resume_skills": resume_skills,
    }
