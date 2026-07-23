import type { AnalysisResult } from '@/types';
import { CATEGORY_COLORS } from '@/data/skills';

export function generateReportHTML(result: AnalysisResult): string {
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const scoreColor =
    result.resumeScore.total >= 80 ? '#10b981'
    : result.resumeScore.total >= 60 ? '#f59e0b'
    : result.resumeScore.total >= 40 ? '#f97316'
    : '#ef4444';

  const breakdownRows = result.resumeScore.breakdown
    .map(
      (b) => `<tr>
        <td>${b.label}</td>
        <td style="text-align:center">${b.score}/${b.maxScore}</td>
        <td style="text-align:center">${b.weight}%</td>
      </tr>`
    )
    .join('');

  const atsRows = result.atsCheck.checks
    .map(
      (c) => `<tr>
        <td>${c.label}</td>
        <td style="text-align:center">${c.passed ? '✓ Pass' : '✗ Fail'}</td>
        <td>${c.detail ?? ''}</td>
      </tr>`
    )
    .join('');

  const suggestionRows = result.suggestions
    .map(
      (s) => `<tr>
        <td style="text-transform:capitalize">${s.type}</td>
        <td><strong>${s.title}</strong><br/>${s.detail}</td>
      </tr>`
    )
    .join('');

  const categoryRows = result.categoryStats
    .map((c) => {
      const pct = c.total > 0 ? Math.round((c.matched / c.total) * 100) : 0;
      const color = CATEGORY_COLORS[c.category] ?? '#64748b';
      return `<tr>
        <td><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${color};margin-right:6px"></span>${c.category}</td>
        <td style="text-align:center">${c.matched}/${c.total}</td>
        <td style="text-align:center">${pct}%</td>
      </tr>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Resume Analysis Report — ${escapeHtml(result.fileName)}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #1e293b; background: #f8fafc; padding: 32px; }
  .header { text-align: center; margin-bottom: 32px; padding: 24px; background: white; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
  .header h1 { font-size: 28px; color: #0f172a; margin-bottom: 4px; }
  .header .meta { color: #64748b; font-size: 14px; }
  .score-hero { display: flex; justify-content: center; gap: 48px; margin: 24px 0; }
  .score-circle { width: 120px; height: 120px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; }
  .score-circle .num { font-size: 36px; font-weight: 700; }
  .score-circle .lbl { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; }
  .section { background: white; border-radius: 12px; padding: 24px; margin-bottom: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
  .section h2 { font-size: 18px; color: #0f172a; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 2px solid #f1f5f9; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  th { text-align: left; padding: 8px 12px; background: #f8fafc; color: #475569; font-weight: 600; }
  td { padding: 8px 12px; border-bottom: 1px solid #f1f5f9; }
  .skills-list { display: flex; flex-wrap: wrap; gap: 8px; }
  .tag { padding: 4px 12px; border-radius: 20px; font-size: 13px; font-weight: 500; }
  .tag.matched { background: #d1fae5; color: #065f46; }
  .tag.missing { background: #fee2e2; color: #991b1b; }
  .footer { text-align: center; color: #94a3b8; font-size: 12px; margin-top: 24px; }
</style>
</head>
<body>
  <div class="header">
    <h1>AI Resume Analysis Report</h1>
    <p class="meta">File: ${escapeHtml(result.fileName)} &nbsp;|&nbsp; Generated: ${date}</p>
    <div class="score-hero">
      <div class="score-circle" style="background:${scoreColor}">
        <span class="num">${result.resumeScore.total}</span>
        <span class="lbl">Resume Score</span>
      </div>
      <div class="score-circle" style="background:#3b82f6">
        <span class="num">${result.atsCheck.score}</span>
        <span class="lbl">ATS Score</span>
      </div>
      <div class="score-circle" style="background:#8b5cf6">
        <span class="num">${Math.round(result.matchRate * 100)}%</span>
        <span class="lbl">Match Rate</span>
      </div>
    </div>
  </div>

  <div class="section">
    <h2>Score Breakdown</h2>
    <table>
      <thead><tr><th>Category</th><th style="text-align:center">Score</th><th style="text-align:center">Weight</th></tr></thead>
      <tbody>${breakdownRows}</tbody>
    </table>
  </div>

  <div class="section">
    <h2>Matched Skills (${result.matchedSkills.length})</h2>
    <div class="skills-list">${result.matchedSkills.map((s) => `<span class="tag matched">${escapeHtml(s.name)}</span>`).join('')}</div>
  </div>

  <div class="section">
    <h2>Missing Skills (${result.missingSkills.length})</h2>
    <div class="skills-list">${result.missingSkills.map((s) => `<span class="tag missing">${escapeHtml(s.name)}</span>`).join('')}</div>
  </div>

  <div class="section">
    <h2>Skill Categories</h2>
    <table>
      <thead><tr><th>Category</th><th style="text-align:center">Matched / Total</th><th style="text-align:center">Coverage</th></tr></thead>
      <tbody>${categoryRows}</tbody>
    </table>
  </div>

  <div class="section">
    <h2>ATS Compatibility</h2>
    <table>
      <thead><tr><th>Check</th><th style="text-align:center">Status</th><th>Detail</th></tr></thead>
      <tbody>${atsRows}</tbody>
    </table>
    ${result.atsCheck.penalties.length > 0 ? `<p style="margin-top:12px;color:#991b1b;font-size:13px"><strong>Penalties:</strong> ${result.atsCheck.penalties.map(escapeHtml).join('; ')}</p>` : ''}
  </div>

  <div class="section">
    <h2>Improvement Suggestions</h2>
    <table>
      <thead><tr><th style="width:120px">Priority</th><th>Suggestion</th></tr></thead>
      <tbody>${suggestionRows}</tbody>
    </table>
  </div>

  <div class="footer">Generated by AI Resume Analyzer &nbsp;|&nbsp; This report is automated and should be used as a guide alongside human review.</div>
</body>
</html>`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function downloadReport(result: AnalysisResult): void {
  const html = generateReportHTML(result);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `resume-report-${result.fileName.replace(/\.[^.]+$/, '')}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
