"""Suggestion engine — generates actionable improvement suggestions."""

import re
from dataclasses import dataclass


@dataclass
class Suggestion:
    type: str
    title: str
    detail: str


def generate_suggestions(
    missing_skills: list,
    resume_score,
    ats_check: dict,
    sections: dict,
    contact_info: dict,
    resume_text: str,
    match_rate: float,
) -> list[Suggestion]:
    """Generate prioritized improvement suggestions."""
    suggestions: list[Suggestion] = []

    if missing_skills:
        top = ", ".join(s.name for s in missing_skills[:5])
        suggestions.append(Suggestion(
            "critical",
            f"Add missing key skills: {top}",
            f"The job description emphasizes {len(missing_skills)} skills not found in "
            "your resume. Tailor your skills section and experience bullets to naturally "
            "include the most important ones.",
        ))

    if match_rate < 0.5:
        suggestions.append(Suggestion(
            "critical",
            "Low keyword match — tailor your resume",
            "Your resume matches fewer than half of the skills in the job description. "
            "Mirror the job's language and prioritize relevant experience at the top.",
        ))

    if not contact_info.get("github"):
        suggestions.append(Suggestion(
            "improvement",
            "Add your GitHub profile link",
            "Including a GitHub URL lets recruiters review your code and projects directly, "
            "strengthening your application for technical roles.",
        ))

    if not contact_info.get("linkedin"):
        suggestions.append(Suggestion(
            "improvement",
            "Add your LinkedIn profile link",
            "A LinkedIn URL is expected on modern resumes and helps recruiters verify "
            "your professional background.",
        ))

    if not re.search(r"\b(\d+%|\$\d|\d+x|reduced|increased|saved|improved|grew|cut|boosted)\b",
                     resume_text, re.IGNORECASE):
        suggestions.append(Suggestion(
            "improvement",
            "Quantify your achievements",
            'Use metrics like "reduced latency by 30%" or "served 10K users" to make '
            "impact concrete. Quantified achievements are far more compelling to recruiters and ATS.",
        ))

    if not sections.get("summary"):
        suggestions.append(Suggestion(
            "improvement",
            "Add a professional summary",
            "A 2–3 line summary at the top frames your application and gives ATS systems "
            "keyword-rich context about your profile.",
        ))

    if not sections.get("projects"):
        suggestions.append(Suggestion(
            "improvement",
            "Include a projects section",
            "Showcase 2–3 relevant projects with technologies used and outcomes achieved. "
            "This is especially valuable for early-career and technical candidates.",
        ))

    if not sections.get("certifications"):
        suggestions.append(Suggestion(
            "tip",
            "Mention relevant certifications",
            "Certifications (AWS, TensorFlow, Scrum, etc.) validate your skills and often "
            "match explicit requirements in job descriptions.",
        ))

    verbs = re.findall(
        r"\b(developed|built|led|managed|designed|implemented|improved|"
        r"launched|created|optimized|delivered)\b",
        resume_text,
        re.IGNORECASE,
    )
    bullets = re.findall(r"^[•\-*]", resume_text, re.MULTILINE)
    if len(verbs) < 5 or len(bullets) < 3:
        suggestions.append(Suggestion(
            "tip",
            "Use strong action verbs in bullet points",
            "Start experience bullets with power verbs (Developed, Led, Optimized) rather "
            "than passive descriptions. Aim for 5+ action-verb bullets.",
        ))

    word_count = len(resume_text.split())
    if word_count < 300:
        suggestions.append(Suggestion(
            "tip",
            "Expand your resume content",
            f"Your resume has ~{word_count} words. Aim for 300–800 words to provide enough "
            "detail for ATS keyword matching without overwhelming recruiters.",
        ))
    elif word_count > 900:
        suggestions.append(Suggestion(
            "tip",
            "Consider trimming your resume",
            f"Your resume has ~{word_count} words. Condense to the most relevant, "
            "high-impact content to keep it under two pages.",
        ))

    if ats_check["penalties"]:
        suggestions.append(Suggestion(
            "critical",
            "Resolve ATS formatting issues",
            " ".join(ats_check["penalties"]),
        ))

    if resume_score.total < 70:
        suggestions.append(Suggestion(
            "tip",
            "Increase keyword density",
            "Weave job-description keywords naturally into your experience and skills "
            "sections. Avoid keyword stuffing, but ensure critical terms appear at least once.",
        ))

    return suggestions
