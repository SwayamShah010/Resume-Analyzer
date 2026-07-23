"""Tests for the scoring and analysis modules."""

from models.skill_matcher import match_skills
from models.resume_scorer import score_resume
from models.ats_score import check_ats
from models.suggestion_engine import generate_suggestions
from utils.helper import extract_contact_info, detect_sections
from main_analysis import run_analysis, build_category_stats


RESUME_TEXT = """Jane Doe
Email: jane.doe@email.com
Phone: +1 (555) 123-4567
LinkedIn: linkedin.com/in/janedoe

Summary
Data scientist with 4 years of experience building machine learning models.

Skills
Python, TensorFlow, PyTorch, SQL, Pandas, NumPy, Scikit-learn, Git, AWS, Matplotlib

Experience
Senior Data Scientist at TechCorp (2021 - Present)
- Developed machine learning models using Python and TensorFlow
- Built data pipelines with SQL and Spark
- Improved model accuracy by 25%
- Led a team of 3 engineers

Education
M.S. in Computer Science, Stanford University

Projects
- NLP sentiment analyzer using Hugging Face transformers
- Computer vision pipeline with OpenCV

Certifications
AWS Certified Machine Learning Specialist
"""

JD_TEXT = """We are seeking a Data Scientist.
Requirements: Python, TensorFlow, PyTorch, SQL, AWS, Docker, Kubernetes, Spark, Git, NLP
Experience with machine learning and data analysis.
Bachelor's degree in CS or related field.
"""


def test_match_skills():
    result = match_skills(RESUME_TEXT, JD_TEXT)
    matched_names = {s.name for s in result["matched"]}
    missing_names = {s.name for s in result["missing"]}

    assert "Python" in matched_names
    assert "TensorFlow" in matched_names
    assert "Docker" in missing_names
    assert "Kubernetes" in missing_names


def test_score_resume_returns_valid_score():
    contact = extract_contact_info(RESUME_TEXT)
    sections = detect_sections(RESUME_TEXT)
    skill_result = match_skills(RESUME_TEXT, JD_TEXT)

    score = score_resume(
        skill_result["matched"], skill_result["missing"],
        skill_result["jd_skills"], skill_result["resume_skills"],
        RESUME_TEXT, sections, contact,
    )

    assert 0 <= score.total <= 100
    assert len(score.breakdown) == 5

    for b in score.breakdown:
        assert b.label
        assert 0 <= b.score <= b.max_score


def test_score_resume_skill_match_weight():
    contact = extract_contact_info(RESUME_TEXT)
    sections = detect_sections(RESUME_TEXT)
    skill_result = match_skills(RESUME_TEXT, JD_TEXT)

    score = score_resume(
        skill_result["matched"], skill_result["missing"],
        skill_result["jd_skills"], skill_result["resume_skills"],
        RESUME_TEXT, sections, contact,
    )

    skill_breakdown = next(b for b in score.breakdown if b.label == "Skill Match")
    assert skill_breakdown.max_score == 40
    assert skill_breakdown.weight == 40


def test_check_ats():
    contact = extract_contact_info(RESUME_TEXT)
    sections = detect_sections(RESUME_TEXT)

    ats = check_ats(RESUME_TEXT, sections, contact, "txt")

    assert 0 <= ats["score"] <= 100
    assert len(ats["checks"]) == 10

    email_check = next(c for c in ats["checks"] if c["label"] == "Email Address")
    assert email_check["passed"] is True

    github_check = next(c for c in ats["checks"] if c["label"] == "GitHub Profile")
    assert github_check["passed"] is False


def test_generate_suggestions():
    contact = extract_contact_info(RESUME_TEXT)
    sections = detect_sections(RESUME_TEXT)
    skill_result = match_skills(RESUME_TEXT, JD_TEXT)
    score = score_resume(
        skill_result["matched"], skill_result["missing"],
        skill_result["jd_skills"], skill_result["resume_skills"],
        RESUME_TEXT, sections, contact,
    )
    ats = check_ats(RESUME_TEXT, sections, contact, "txt")
    match_rate = len(skill_result["matched"]) / len(skill_result["jd_skills"])

    suggestions = generate_suggestions(
        skill_result["missing"], score, ats, sections,
        contact, RESUME_TEXT, match_rate,
    )

    assert len(suggestions) > 0
    types = {s.type for s in suggestions}
    assert "critical" in types or "improvement" in types or "tip" in types


def test_run_analysis_full_pipeline():
    result = run_analysis(RESUME_TEXT, JD_TEXT, "txt")

    assert 0 <= result["resume_score"].total <= 100
    assert 0 <= result["ats_check"]["score"] <= 100
    assert len(result["matched_skills"]) > 0
    assert len(result["missing_skills"]) > 0
    assert len(result["suggestions"]) > 0
    assert result["word_count"] > 0
    assert result["contact_info"]["email"] is not None
    assert result["contact_info"]["linkedin"] is not None


def test_build_category_stats():
    skill_result = match_skills(RESUME_TEXT, JD_TEXT)
    stats = build_category_stats(skill_result["matched"], skill_result["jd_skills"])

    assert len(stats) > 0
    for stat in stats:
        assert stat["total"] > 0
        assert 0 <= stat["matched"] <= stat["total"]


def test_extract_contact_info():
    contact = extract_contact_info(RESUME_TEXT)
    assert contact["email"] == "jane.doe@email.com"
    assert contact["phone"] is not None
    assert contact["linkedin"] is not None
    assert contact["github"] is None


def test_detect_sections():
    sections = detect_sections(RESUME_TEXT)
    assert sections["email"] is True
    assert sections["skills"] is True
    assert sections["education"] is True
    assert sections["experience"] is True
    assert sections["summary"] is True
    assert sections["projects"] is True
    assert sections["certifications"] is True
