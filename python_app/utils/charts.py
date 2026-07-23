"""Chart generation using Plotly and matplotlib."""

import io

import plotly.graph_objects as go
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

from utils.constants import CATEGORY_COLORS, CATEGORY_ORDER


def create_gauge_chart(score: int, title: str = "Resume Score") -> go.Figure:
    """Create a gauge chart for a 0-100 score."""
    color = (
        "#10b981" if score >= 80
        else "#f59e0b" if score >= 60
        else "#f97316" if score >= 40
        else "#ef4444"
    )

    fig = go.Figure(go.Indicator(
        mode="gauge+number",
        value=score,
        title={"text": title, "font": {"size": 16, "color": "#475569"}},
        gauge={
            "axis": {"range": [0, 100], "tickwidth": 1, "tickcolor": "#cbd5e1"},
            "bar": {"color": color},
            "bgcolor": "white",
            "borderwidth": 0,
            "steps": [
                {"range": [0, 40], "color": "#fef2f2"},
                {"range": [40, 60], "color": "#fff7ed"},
                {"range": [60, 80], "color": "#fefce8"},
                {"range": [80, 100], "color": "#f0fdf4"},
            ],
            "threshold": {
                "line": {"color": color, "width": 4},
                "thickness": 0.8,
                "value": score,
            },
        },
    ))
    fig.update_layout(height=280, margin=dict(l=20, r=20, t=50, b=20))
    return fig


def create_donut_chart(matched_count: int, missing_count: int) -> go.Figure:
    """Create a donut chart for matched vs missing skills."""
    total = matched_count + missing_count
    pct = round((matched_count / total) * 100) if total > 0 else 0

    fig = go.Figure(go.Pie(
        labels=["Matched", "Missing"],
        values=[matched_count, missing_count] if total > 0 else [1, 0],
        hole=0.6,
        marker={"colors": [CATEGORY_COLORS["Programming"], CATEGORY_COLORS["Cloud"]]},
        textinfo="label+value",
        textposition="outside",
        showlegend=False,
    ))
    fig.update_layout(
        height=280,
        margin=dict(l=20, r=20, t=30, b=30),
        annotations=[{
            "text": f"{pct}%<br><span style='font-size:11px;color:#94a3b8'>Matched</span>",
            "x": 0.5, "y": 0.5,
            "font": {"size": 22, "color": "#1e293b"},
            "showarrow": False,
        }],
    )
    return fig


def create_radar_chart(category_stats: list[dict]) -> go.Figure:
    """Create a radar chart for skill category coverage."""
    if not category_stats:
        fig = go.Figure()
        fig.update_layout(
            height=350,
            annotations=[{"text": "No category data", "xref": "paper", "yref": "paper",
                          "showarrow": False, "font": {"size": 14, "color": "#94a3b8"}}],
        )
        return fig

    categories = [s["category"] for s in category_stats]
    ratios = [
        (s["matched"] / s["total"] * 100) if s["total"] > 0 else 0
        for s in category_stats
    ]

    fig = go.Figure(go.Scatterpolar(
        r=ratios + [ratios[0]] if ratios else [],
        theta=categories + [categories[0]] if categories else [],
        fill="toself",
        fillcolor="rgba(59,130,246,0.15)",
        line={"color": "#3b82f6", "width": 2},
        name="Coverage",
    ))
    fig.update_layout(
        polar=dict(
            radialaxis=dict(visible=True, range=[0, 100], tickfont={"size": 9}),
            angularaxis=dict(tickfont={"size": 10}),
        ),
        height=350,
        margin=dict(l=40, r=40, t=30, b=30),
        showlegend=False,
    )
    return fig


def create_score_bar_chart(breakdown: list[dict]) -> go.Figure:
    """Create a horizontal bar chart for score breakdown."""
    labels = [b["label"] for b in breakdown]
    scores = [b["score"] for b in breakdown]
    max_scores = [b["max_score"] for b in breakdown]
    colors = [
        "#10b981" if (s / m * 100) >= 80
        else "#f59e0b" if (s / m * 100) >= 60
        else "#f97316" if (s / m * 100) >= 40
        else "#ef4444"
        for s, m in zip(scores, max_scores)
    ]

    fig = go.Figure(go.Bar(
        x=scores,
        y=labels,
        orientation="h",
        marker_color=colors,
        text=[f"{int(s)}/{int(m)}" for s, m in zip(scores, max_scores)],
        textposition="outside",
        hovertemplate="<b>%{y}</b>: %{x} / %{customdata}<extra></extra>",
        customdata=max_scores,
    ))
    fig.update_layout(
        height=300,
        margin=dict(l=20, r=60, t=20, b=20),
        xaxis=dict(range=[0, max(max_scores) + 5], showgrid=False, zeroline=False),
        yaxis=dict(tickfont={"size": 12}),
        font={"color": "#475569"},
        showlegend=False,
    )
    return fig


def create_skill_category_bar(category_stats: list[dict]) -> go.Figure:
    """Create a grouped bar chart for skill categories: matched vs total."""
    if not category_stats:
        return go.Figure()

    categories = [s["category"] for s in category_stats]
    matched = [s["matched"] for s in category_stats]
    total = [s["total"] for s in category_stats]
    colors = [CATEGORY_COLORS.get(c, "#64748b") for c in categories]

    fig = go.Figure()
    fig.add_trace(go.Bar(name="Matched", x=categories, y=matched, marker_color=colors))
    fig.add_trace(go.Bar(name="Total", x=categories, y=total,
                         marker_color=[_lighten(c) for c in colors]))
    fig.update_layout(
        barmode="overlay",
        height=320,
        margin=dict(l=20, r=20, t=20, b=60),
        font={"color": "#475569"},
        legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="right", x=1),
        xaxis=dict(tickangle=-30),
    )
    return fig


def _lighten(hex_color: str, factor: float = 0.4) -> str:
    """Lighten a hex color by mixing with white."""
    h = hex_color.lstrip("#")
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    r = int(r + (255 - r) * factor)
    g = int(g + (255 - g) * factor)
    b = int(b + (255 - b) * factor)
    return f"#{r:02x}{g:02x}{b:02x}"


def create_skills_pie_chart(resume_skills: list, title: str = "Skills by Category") -> go.Figure:
    """Create a pie chart of resume skills grouped by category."""
    if not resume_skills:
        return go.Figure()

    cat_counts: dict[str, int] = {}
    for skill in resume_skills:
        cat = skill.category
        cat_counts[cat] = cat_counts.get(cat, 0) + 1

    cats = list(cat_counts.keys())
    counts = [cat_counts[c] for c in cats]
    colors = [CATEGORY_COLORS.get(c, "#64748b") for c in cats]

    fig = go.Figure(go.Pie(
        labels=cats, values=counts, hole=0.3,
        marker={"colors": colors},
        textinfo="label+percent",
    ))
    fig.update_layout(height=320, margin=dict(l=20, r=20, t=30, b=20))
    return fig
