"""ATS compatibility checker — verifies resume structure and formatting."""

import re


def check_ats(resume_text: str, sections: dict, contact_info: dict, file_type: str) -> dict:
    """Check ATS compatibility and return score, checks, and penalties.

    Returns:
        Dict with score (0-100), checks list, and penalties list.
    """
    checks = []

    checks.append({
        "label": "Contact Information",
        "passed": sections.get("contact") or (contact_info.get("email") and contact_info.get("phone")),
        "detail": "Email and phone found" if contact_info.get("email") and contact_info.get("phone")
                  else "Missing email or phone",
    })
    checks.append({
        "label": "Email Address",
        "passed": bool(contact_info.get("email")),
        "detail": contact_info.get("email") or "No email detected",
    })
    checks.append({
        "label": "Phone Number",
        "passed": bool(contact_info.get("phone")),
        "detail": "Present" if contact_info.get("phone") else "No phone detected",
    })
    checks.append({
        "label": "LinkedIn Profile",
        "passed": bool(contact_info.get("linkedin")),
        "detail": contact_info.get("linkedin") or "No LinkedIn URL found",
    })
    checks.append({
        "label": "GitHub Profile",
        "passed": bool(contact_info.get("github")),
        "detail": contact_info.get("github") or "No GitHub URL found",
    })
    checks.append({
        "label": "Skills Section",
        "passed": sections.get("skills", False),
        "detail": "Dedicated skills section detected" if sections.get("skills")
                  else "No clear skills section",
    })
    checks.append({
        "label": "Education Section",
        "passed": sections.get("education", False),
        "detail": "Present" if sections.get("education") else "No education section detected",
    })
    checks.append({
        "label": "Experience Section",
        "passed": sections.get("experience", False),
        "detail": "Present" if sections.get("experience") else "No experience section detected",
    })
    checks.append({
        "label": "Projects Section",
        "passed": sections.get("projects", False),
        "detail": "Present" if sections.get("projects") else "No projects section detected",
    })
    checks.append({
        "label": "Professional Summary",
        "passed": sections.get("summary", False),
        "detail": "Present" if sections.get("summary") else "No summary/objective section",
    })

    penalties = []
    lower = resume_text.lower()

    if file_type == "pdf":
        if re.search(r"figure|image|photo|graphic|\.png|\.jpg", resume_text, re.IGNORECASE):
            penalties.append("Resume may contain images that ATS cannot parse")

    if re.search(r"\b(table|tabular|column|row)\b", resume_text, re.IGNORECASE):
        penalties.append("Tables detected — ATS may struggle to parse tabular content")

    if len(resume_text) < 500:
        penalties.append("Resume text is very short — content may be embedded in images")

    special_chars = re.findall(r"[^a-zA-Z0-9\s.,;:!?'\"()\-/@+#]", resume_text)
    if len(special_chars) / max(len(resume_text), 1) > 0.05:
        penalties.append("High special-character density may interfere with ATS parsing")

    if re.search(r"\b\s{6,}\b", resume_text) and "|" in lower:
        penalties.append("Possible multi-column layout detected")

    score = 100
    for check in checks:
        if not check["passed"]:
            score -= 8
    score -= len(penalties) * 5

    return {"score": max(0, min(100, score)), "checks": checks, "penalties": penalties}
