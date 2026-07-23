"""
AI Resume Analyzer — Streamlit Web App
Run: streamlit run app.py
"""

import json
import os

import streamlit as st

from parser.resume_parser import parse_resume, parse_text_resume
from main_analysis import run_analysis
from utils.charts import (
    create_gauge_chart, create_donut_chart, create_radar_chart,
    create_score_bar_chart, create_skill_category_bar,
)
from utils.report_generator import generate_pdf_report
from utils.constants import REPORTS_DIR

# ---------- Page Config ----------
st.set_page_config(
    page_title="ResumeLens — AI Resume Analyzer",
    page_icon=":material/description:",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ---------- Custom CSS ----------
st.markdown("""
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap');

:root {
    --font-sans: 'Inter', system-ui, sans-serif;
    --font-display: 'Sora', system-ui, sans-serif;
}

html, body, [class*="css"] {
    font-family: var(--font-sans) !important;
}

h1, h2, h3, h4 {
    font-family: var(--font-display) !important;
}

#MainMenu, footer {visibility: hidden;}

/* Hero */
.hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 999px;
    background: #eff6ff;
    border: 1px solid #dbeafe;
    color: #2563eb;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 16px;
}
.hero-badge .dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #3b82f6;
    animation: pulse 2s infinite;
}
@keyframes pulse { 0%,100% {opacity:1} 50% {opacity:0.4} }

/* Cards */
.stCard {
    background: white;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    padding: 20px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    margin-bottom: 16px;
}

/* Score tier badge */
.score-tier {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    margin-bottom: 8px;
}

/* Upload area */
.upload-zone {
    border: 2px dashed #cbd5e1;
    border-radius: 12px;
    padding: 32px;
    text-align: center;
    transition: all 0.2s;
}
.upload-zone:hover {
    border-color: #93c5fd;
    background: #f8fafc;
}

/* Skill tags */
.skill-tag {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 500;
    margin: 2px;
}

/* Suggestions */
.suggestion-card {
    border-radius: 12px;
    padding: 14px 16px;
    margin-bottom: 10px;
}
.suggestion-critical { background: #fef2f2; border: 1px solid #fecaca; }
.suggestion-improvement { background: #fffbeb; border: 1px solid #fde68a; }
.suggestion-tip { background: #eff6ff; border: 1px solid #bfdbfe; }

.suggestion-label {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 2px 8px;
    border-radius: 4px;
}
.label-critical { background: #fee2e2; color: #b91c1c; }
.label-improvement { background: #fef3c7; color: #b45309; }
.label-tip { background: #dbeafe; color: #1d4ed8; }

/* Buttons */
.stButton > button {
    border-radius: 12px;
    font-weight: 600;
    transition: all 0.15s;
}
.stButton > button:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

/* Divider */
.custom-divider {
    height: 1px;
    background: #e2e8f0;
    margin: 16px 0;
}
</style>
""", unsafe_allow_html=True)


# ---------- Load Job Roles ----------
def load_job_roles():
    path = os.path.join(os.path.dirname(__file__), "data", "job_roles.json")
    with open(path, encoding="utf-8") as f:
        return json.load(f)


JOB_ROLES = load_job_roles()
ROLE_TITLES = [r["title"] for r in JOB_ROLES]


# ---------- UI Helpers ----------
def score_tier(score: int) -> tuple[str, str]:
    if score >= 80:
        return "Excellent", "#10b981"
    elif score >= 60:
        return "Good", "#f59e0b"
    elif score >= 40:
        return "Fair", "#f97316"
    else:
        return "Needs Work", "#ef4444"


def render_skill_tags(skills, color_bg: str, color_text: str):
    tags_html = "".join(
        f'<span class="skill-tag" style="background:{color_bg};color:{color_text};">'
        f'{s.name}</span>'
        for s in skills
    )
    st.markdown(tags_html, unsafe_allow_html=True)


def render_suggestions(suggestions):
    type_config = {
        "critical": ("suggestion-critical", "label-critical"),
        "improvement": ("suggestion-improvement", "label-improvement"),
        "tip": ("suggestion-tip", "label-tip"),
    }
    html_parts = []
    for s in suggestions:
        card_cls, label_cls = type_config.get(s.type, ("suggestion-tip", "label-tip"))
        html_parts.append(f"""
        <div class="suggestion-card {card_cls}">
            <span class="suggestion-label {label_cls}">{s.type}</span>
            <p style="margin:6px 0 0 0;font-weight:600;color:#1e293b;font-size:14px;">{s.title}</p>
            <p style="margin:4px 0 0 0;color:#475569;font-size:13px;line-height:1.5;">{s.detail}</p>
        </div>
        """)
    st.markdown("".join(html_parts), unsafe_allow_html=True)


def render_ats_checks(checks, penalties):
    rows = []
    for check in checks:
        icon = "✅" if check["passed"] else "❌"
        detail = check.get("detail") or ""
        color = "#10b981" if check["passed"] else "#ef4444"
        rows.append(
            f"<tr><td style='padding:6px 0;'>{icon}</td>"
            f"<td style='padding:6px 8px;color:#334155;font-size:13px;'>{check['label']}</td>"
            f"<td style='padding:6px 8px;color:#94a3b8;font-size:12px;'>{detail}</td></tr>"
        )
    st.markdown(
        f"<table style='width:100%;border-collapse:collapse;'>{''.join(rows)}</table>",
        unsafe_allow_html=True,
    )

    if penalties:
        st.markdown("**⚠️ Formatting Penalties**")
        for p in penalties:
            st.markdown(f"- {p}")


def render_keywords(jd_keywords, resume_keywords):
    jd_set = set(jd_keywords)
    resume_set = set(resume_keywords)

    st.markdown("**From Job Description**")
    jd_html = ""
    for kw in jd_keywords[:18]:
        bg = "#d1fae5" if kw in resume_set else "#f1f5f9"
        color = "#065f46" if kw in resume_set else "#64748b"
        jd_html += f'<span class="skill-tag" style="background:{bg};color:{color};">{kw}</span>'
    st.markdown(jd_html, unsafe_allow_html=True)

    st.markdown("")
    st.markdown("**From Your Resume**")
    res_html = ""
    for kw in resume_keywords[:18]:
        bg = "#d1fae5" if kw in jd_set else "#f1f5f9"
        color = "#065f46" if kw in jd_set else "#64748b"
        res_html += f'<span class="skill-tag" style="background:{bg};color:{color};">{kw}</span>'
    st.markdown(res_html, unsafe_allow_html=True)


# ---------- Session State ----------
def init_state():
    defaults = {
        "analysis_result": None,
        "resume_text": None,
        "file_name": None,
        "file_type": None,
        "file_size": None,
        "error": None,
    }
    for k, v in defaults.items():
        if k not in st.session_state:
            st.session_state[k] = v


init_state()


# ---------- Header ----------
def render_header():
    st.markdown("""
    <div style="display:flex;align-items:center;gap:10px;padding:8px 0 20px 0;">
        <div style="width:40px;height:40px;border-radius:12px;
                    background:linear-gradient(135deg,#3b82f6,#22d3ee);
                    display:flex;align-items:center;justify-content:center;
                    box-shadow:0 4px 12px rgba(59,130,246,0.25);">
            <span style="font-size:20px;">📄</span>
        </div>
        <div>
            <h1 style="margin:0;font-size:22px;color:#0f172a;">
                Resume<span style="color:#2563eb;">Lens</span>
            </h1>
            <p style="margin:0;font-size:10px;color:#94a3b8;font-weight:600;
                      text-transform:uppercase;letter-spacing:1px;">
                AI Resume Analyzer
            </p>
        </div>
    </div>
    """, unsafe_allow_html=True)


render_header()


# ---------- Main UI ----------
result = st.session_state.analysis_result

if result:
    # ==================== DASHBOARD ====================
    score = result["resume_score"]
    ats = result["ats_check"]
    tier, tier_color = score_tier(score.total)

    col_btn1, col_btn2 = st.columns([1, 1])
    with col_btn1:
        if st.button("📥 Download PDF Report", use_container_width=True, type="primary"):
            with st.spinner("Generating report…"):
                report_path = generate_pdf_report(result, st.session_state.file_name or "resume")
                with open(report_path, "rb") as f:
                    st.download_button(
                        label="⬇️ Save Report",
                        data=f,
                        file_name=os.path.basename(report_path),
                        mime="application/pdf",
                        use_container_width=True,
                    )
    with col_btn2:
        if st.button("🔄 New Analysis", use_container_width=True):
            for k in list(st.session_state.keys()):
                if k != "_st_global":
                    del st.session_state[k]
            init_state()
            st.rerun()

    st.markdown(f"""
    <div style="margin:12px 0;">
        <span class="score-tier" style="background:{tier_color}22;color:{tier_color};">{tier}</span>
        <span style="color:#94a3b8;font-size:12px;margin-left:8px;">
            {st.session_state.file_name} · {result["word_count"]} words analyzed
        </span>
    </div>
    """, unsafe_allow_html=True)

    # --- Score gauges row ---
    c1, c2, c3 = st.columns(3)
    with c1:
        st.plotly_chart(
            create_gauge_chart(score.total, "Resume Score"),
            use_container_width=True,
        )
    with c2:
        st.plotly_chart(
            create_gauge_chart(ats["score"], "ATS Compatibility"),
            use_container_width=True,
        )
    with c3:
        st.plotly_chart(
            create_donut_chart(len(result["matched_skills"]), len(result["missing_skills"])),
            use_container_width=True,
        )

    st.markdown("<div class='custom-divider'></div>", unsafe_allow_html=True)

    # --- Breakdown + radar ---
    c1, c2 = st.columns(2)
    with c1:
        st.markdown("#### Score Breakdown")
        breakdown_data = [
            {"label": b.label, "score": b.score, "max_score": b.max_score}
            for b in score.breakdown
        ]
        st.plotly_chart(create_score_bar_chart(breakdown_data), use_container_width=True)
    with c2:
        st.markdown("#### Skill Category Coverage")
        st.plotly_chart(create_radar_chart(result["category_stats"]), use_container_width=True)

    st.markdown("<div class='custom-divider'></div>", unsafe_allow_html=True)

    # --- Skills ---
    st.markdown("#### Skills Analysis")
    sc1, sc2, sc3 = st.columns(3)
    with sc1:
        st.markdown(f"**✅ Matched ({len(result['matched_skills'])})**")
        render_skill_tags(result["matched_skills"], "#d1fae5", "#065f46")
    with sc2:
        st.markdown(f"**❌ Missing ({len(result['missing_skills'])})**")
        render_skill_tags(result["missing_skills"], "#fee2e2", "#991b1b")
    with sc3:
        st.markdown(f"**🏷️ All Found ({len(result['found_skills'])})**")
        render_skill_tags(result["found_skills"], "#dbeafe", "#1e40af")

    st.markdown("<div class='custom-divider'></div>", unsafe_allow_html=True)

    # --- Category bar ---
    if result["category_stats"]:
        st.markdown("#### Skill Category Breakdown")
        st.plotly_chart(
            create_skill_category_bar(result["category_stats"]),
            use_container_width=True,
        )

    st.markdown("<div class='custom-divider'></div>", unsafe_allow_html=True)

    # --- ATS + Keywords ---
    c1, c2 = st.columns(2)
    with c1:
        st.markdown("#### ATS Compatibility")
        passed = sum(1 for c in ats["checks"] if c["passed"])
        st.markdown(f"**{passed}/{len(ats['checks'])} checks passed**")
        render_ats_checks(ats["checks"], ats["penalties"])
    with c2:
        st.markdown("#### Keyword Comparison")
        render_keywords(result["jd_keywords"], result["resume_keywords"])

    st.markdown("<div class='custom-divider'></div>", unsafe_allow_html=True)

    # --- Suggestions ---
    crit = sum(1 for s in result["suggestions"] if s.type == "critical")
    impr = sum(1 for s in result["suggestions"] if s.type == "improvement")
    tips = sum(1 for s in result["suggestions"] if s.type == "tip")
    st.markdown(f"#### Improvement Suggestions  ")
    st.markdown(
        f"<span style='font-size:11px;font-weight:600;'>"
        f"<span style='color:#b91c1c;'>{crit} Critical</span> &nbsp; "
        f"<span style='color:#b45309;'>{impr} Improvements</span> &nbsp; "
        f"<span style='color:#1d4ed8;'>{tips} Tips</span>"
        f"</span>",
        unsafe_allow_html=True,
    )
    render_suggestions(result["suggestions"])

else:
    # ==================== INPUT VIEW ====================
    if not st.session_state.resume_text:
        st.markdown("""
        <div style="text-align:center;padding:20px 0 30px 0;">
            <div class="hero-badge">
                <span class="dot"></span>
                Runs entirely in your browser — no data leaves your device
            </div>
            <h2 style="font-size:32px;color:#0f172a;margin:12px 0;">
                Optimize your resume for any job
            </h2>
            <p style="color:#64748b;font-size:16px;max-width:500px;margin:0 auto;">
                Upload your resume, paste a job description, and get an instant ATS score,
                skill gap analysis, and actionable suggestions.
            </p>
        </div>
        """, unsafe_allow_html=True)

    col_left, col_right = st.columns([2, 3])

    # --- Left column: Upload + features ---
    with col_left:
        st.markdown("##### Upload Resume")
        uploaded = st.file_uploader(
            "Choose a PDF, DOCX, or TXT file",
            type=["pdf", "docx", "txt"],
            label_visibility="collapsed",
        )

        if uploaded is not None:
            try:
                file_bytes = uploaded.getvalue()
                text = parse_resume(file_bytes, uploaded.name)
                st.session_state.resume_text = text
                st.session_state.file_name = uploaded.name
                st.session_state.file_size = uploaded.size
                st.session_state.file_type = uploaded.name.split(".")[-1].lower()
                st.success(f"✅ {uploaded.name} uploaded ({len(text.split())} words)")
            except Exception as e:
                st.error(f"❌ {e}")
        elif st.session_state.resume_text:
            st.success(
                f"✅ {st.session_state.file_name} "
                f"({len(st.session_state.resume_text.split())} words)"
            )

        st.markdown("")
        if st.button("✨ Try with sample resume", use_container_width=True):
            sample_path = os.path.join(
                os.path.dirname(__file__), "data", "sample_resumes", "sample_resume.txt"
            )
            with open(sample_path, encoding="utf-8") as f:
                st.session_state.resume_text = parse_text_resume(f.read())
            st.session_state.file_name = "sample_resume.txt"
            st.session_state.file_type = "txt"
            st.session_state.file_size = os.path.getsize(sample_path)
            st.rerun()

        st.markdown("")
        st.markdown("##### What you'll get")
        features = [
            ("🧠", "Skill extraction & matching"),
            ("🛡️", "ATS compatibility check"),
            ("📊", "Visual score breakdown"),
        ]
        for icon, label in features:
            st.markdown(
                f"<div style='display:flex;align-items:center;gap:10px;margin-bottom:8px;'>"
                f"<span style='font-size:18px;'>{icon}</span>"
                f"<span style='color:#475569;font-size:14px;font-weight:500;'>{label}</span>"
                f"</div>",
                unsafe_allow_html=True,
            )

    # --- Right column: Job description ---
    with col_right:
        st.markdown("##### Job Description")
        selected_title = st.selectbox("Select a job role template", ROLE_TITLES)
        role = next(r for r in JOB_ROLES if r["title"] == selected_title)

        jd = st.text_area(
            "Paste or edit the job description",
            value=role["description"],
            height=250,
            label_visibility="collapsed",
        )

        st.markdown("")
        can_analyze = bool(st.session_state.resume_text) and bool(jd.strip())
        if st.button(
            "🔍 Analyze Resume",
            use_container_width=True,
            type="primary",
            disabled=not can_analyze,
        ):
            with st.spinner("Analyzing your resume…"):
                try:
                    analysis = run_analysis(
                        st.session_state.resume_text,
                        jd.strip(),
                        st.session_state.file_type or "txt",
                    )
                    st.session_state.analysis_result = analysis
                    st.rerun()
                except Exception as e:
                    st.error(f"❌ Analysis failed: {e}")

    # --- Steps ---
    st.markdown("<div class='custom-divider'></div>", unsafe_allow_html=True)
    steps = [
        ("1", "Upload", "Add your resume as PDF or DOCX"),
        ("2", "Describe", "Paste a job description or pick a template"),
        ("3", "Analyze", "Get scores, charts, and suggestions"),
        ("4", "Download", "Export a full analysis report"),
    ]
    cols = st.columns(4)
    for col, (num, title, desc) in zip(cols, steps):
        with col:
            st.markdown(
                f"""
                <div class="stCard" style="position:relative;min-height:90px;">
                    <span style="position:absolute;top:-10px;left:-6px;
                                 width:26px;height:26px;border-radius:50%;
                                 background:#0f172a;color:white;font-size:11px;
                                 font-weight:700;display:flex;align-items:center;
                                 justify-content:center;">{num}</span>
                    <h4 style="margin:6px 0 4px 0;font-size:14px;">{title}</h4>
                    <p style="color:#94a3b8;font-size:12px;margin:0;">{desc}</p>
                </div>
                """,
                unsafe_allow_html=True,
            )

# ---------- Footer ----------
st.markdown("""
<div style="border-top:1px solid #e2e8f0;margin-top:40px;padding:20px 0;
            display:flex;justify-content:space-between;color:#94a3b8;font-size:12px;">
    <span>ResumeLens — All processing happens locally.</span>
    <span>5 job role templates · 180+ skills indexed</span>
</div>
""", unsafe_allow_html=True)
