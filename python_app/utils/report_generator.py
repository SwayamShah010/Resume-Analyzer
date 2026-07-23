"""PDF report generator using reportlab."""

import os
from datetime import datetime

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak,
)
from reportlab.lib.enums import TA_CENTER, TA_LEFT

from utils.constants import CATEGORY_COLORS, REPORTS_DIR


def generate_pdf_report(analysis: dict, file_name: str) -> str:
    """Generate a PDF report and return the file path.

    Args:
        analysis: Full analysis result dict.
        file_name: Original resume file name for naming.

    Returns:
        Path to the generated PDF file.
    """
    base = os.path.splitext(file_name)[0]
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    output_path = os.path.join(REPORTS_DIR, f"resume_report_{base}_{timestamp}.pdf")

    doc = SimpleDocTemplate(
        output_path, pagesize=letter,
        leftMargin=0.75 * inch, rightMargin=0.75 * inch,
        topMargin=0.75 * inch, bottomMargin=0.75 * inch,
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle("CustomTitle", parent=styles["Title"],
                                  fontSize=22, textColor=colors.HexColor("#0f172a"),
                                  spaceAfter=4, alignment=TA_CENTER)
    subtitle_style = ParagraphStyle("Subtitle", parent=styles["Normal"],
                                     fontSize=10, textColor=colors.HexColor("#64748b"),
                                     alignment=TA_CENTER, spaceAfter=20)
    section_style = ParagraphStyle("Section", parent=styles["Heading2"],
                                    fontSize=14, textColor=colors.HexColor("#0f172a"),
                                    spaceBefore=16, spaceAfter=8)
    body_style = ParagraphStyle("Body", parent=styles["Normal"],
                                 fontSize=10, textColor=colors.HexColor("#334155"),
                                 leading=14)
    cell_style = ParagraphStyle("Cell", parent=styles["Normal"],
                                 fontSize=9, textColor=colors.HexColor("#334155"),
                                 leading=12)
    cell_bold = ParagraphStyle("CellBold", parent=cell_style, fontName="Helvetica-Bold")

    story: list = []

    # Header
    story.append(Paragraph("AI Resume Analysis Report", title_style))
    date_str = datetime.now().strftime("%B %d, %Y")
    story.append(Paragraph(
        f"File: {file_name} &nbsp;|&nbsp; Generated: {date_str}",
        subtitle_style,
    ))

    # Score summary boxes
    score = analysis["resume_score"]
    ats = analysis["ats_check"]
    match_pct = round(analysis["match_rate"] * 100)

    score_color = (
        colors.HexColor("#10b981") if score.total >= 80
        else colors.HexColor("#f59e0b") if score.total >= 60
        else colors.HexColor("#f97316") if score.total >= 40
        else colors.HexColor("#ef4444")
    )

    score_table = Table(
        [[
            Paragraph(f'<font size="28"><b>{score.total}</b></font><br/><font size="8" color="#64748b">RESUME SCORE</font>', ParagraphStyle("s1", parent=body_style, alignment=TA_CENTER)),
            Paragraph(f'<font size="28"><b>{ats["score"]}</b></font><br/><font size="8" color="#64748b">ATS SCORE</font>', ParagraphStyle("s2", parent=body_style, alignment=TA_CENTER)),
            Paragraph(f'<font size="28"><b>{match_pct}%</b></font><br/><font size="8" color="#64748b">MATCH RATE</font>', ParagraphStyle("s3", parent=body_style, alignment=TA_CENTER)),
        ]],
        colWidths=[2.2 * inch, 2.2 * inch, 2.2 * inch],
    )
    score_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (0, 0), score_color),
        ("BACKGROUND", (1, 0), (1, 0), colors.HexColor("#3b82f6")),
        ("BACKGROUND", (2, 0), (2, 0), colors.HexColor("#8b5cf6")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("ALIGN", (0, 0), (-1, -1), "CENTER"),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 12),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 12),
        ("BOX", (0, 0), (-1, -1), 0, colors.white),
    ]))
    story.append(score_table)
    story.append(Spacer(1, 20))

    # Score breakdown
    story.append(Paragraph("Score Breakdown", section_style))
    breakdown_data = [["Category", "Score", "Weight"]]
    for b in score.breakdown:
        breakdown_data.append([
            Paragraph(b.label, cell_style),
            f"{int(b.score)}/{int(b.max_score)}",
            f"{b.weight}%",
        ])
    breakdown_table = Table(breakdown_data, colWidths=[3 * inch, 1.5 * inch, 1.5 * inch])
    breakdown_table.setStyle(_table_style())
    story.append(breakdown_table)

    # Matched skills
    story.append(Paragraph(f"Matched Skills ({len(analysis['matched_skills'])})", section_style))
    matched_names = ", ".join(s.name for s in analysis["matched_skills"]) or "None"
    story.append(Paragraph(matched_names, body_style))

    # Missing skills
    story.append(Paragraph(f"Missing Skills ({len(analysis['missing_skills'])})", section_style))
    missing_names = ", ".join(s.name for s in analysis["missing_skills"]) or "None"
    story.append(Paragraph(missing_names, body_style))

    # Skill categories
    story.append(Paragraph("Skill Categories", section_style))
    cat_data = [["Category", "Matched / Total", "Coverage"]]
    for stat in analysis["category_stats"]:
        pct = round((stat["matched"] / stat["total"]) * 100) if stat["total"] > 0 else 0
        cat_data.append([
            Paragraph(stat["category"], cell_style),
            f"{stat['matched']}/{stat['total']}",
            f"{pct}%",
        ])
    if len(cat_data) > 1:
        cat_table = Table(cat_data, colWidths=[3 * inch, 1.5 * inch, 1.5 * inch])
        cat_table.setStyle(_table_style())
        story.append(cat_table)
    else:
        story.append(Paragraph("No category data available.", body_style))

    story.append(PageBreak())

    # ATS compatibility
    story.append(Paragraph("ATS Compatibility", section_style))
    ats_data = [["Check", "Status", "Detail"]]
    for check in ats["checks"]:
        status = "Pass" if check["passed"] else "Fail"
        ats_data.append([
            Paragraph(check["label"], cell_style),
            status,
            Paragraph(check.get("detail") or "", cell_style),
        ])
    ats_table = Table(ats_data, colWidths=[2 * inch, 0.8 * inch, 3.2 * inch])
    ats_table.setStyle(_table_style())
    story.append(ats_table)

    if ats["penalties"]:
        story.append(Spacer(1, 10))
        penalty_text = "<b>Penalties:</b> " + "; ".join(ats["penalties"])
        story.append(Paragraph(
            penalty_text,
            ParagraphStyle("penalty", parent=body_style, textColor=colors.HexColor("#991b1b")),
        ))

    # Suggestions
    story.append(Paragraph("Improvement Suggestions", section_style))
    sugg_data = [["Priority", "Suggestion"]]
    for s in analysis["suggestions"]:
        sugg_data.append([
            Paragraph(s.type.capitalize(), cell_bold),
            Paragraph(f"<b>{s.title}</b><br/>{s.detail}", cell_style),
        ])
    if len(sugg_data) > 1:
        sugg_table = Table(sugg_data, colWidths=[1.2 * inch, 4.8 * inch])
        sugg_table.setStyle(_table_style())
        story.append(sugg_table)
    else:
        story.append(Paragraph("No suggestions — your resume looks great!", body_style))

    # Footer
    story.append(Spacer(1, 30))
    story.append(Paragraph(
        "Generated by AI Resume Analyzer &nbsp;|&nbsp; This report is automated and "
        "should be used as a guide alongside human review.",
        ParagraphStyle("footer", parent=body_style, fontSize=8,
                       textColor=colors.HexColor("#94a3b8"), alignment=TA_CENTER),
    ))

    doc.build(story)
    return output_path


def _table_style() -> TableStyle:
    """Standard table style."""
    return TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#f8fafc")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.HexColor("#475569")),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, 0), 9),
        ("ALIGN", (1, 0), (-1, -1), "CENTER"),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#e2e8f0")),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f8fafc")]),
    ])
