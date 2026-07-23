import type { ScoreBreakdownItem } from '@/types';

interface BarChartProps {
  items: ScoreBreakdownItem[];
}

export function ScoreBarChart({ items }: BarChartProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => {
        const pct = item.maxScore > 0 ? (item.score / item.maxScore) * 100 : 0;
        const color =
          pct >= 80 ? '#10b981' : pct >= 60 ? '#f59e0b' : pct >= 40 ? '#f97316' : '#ef4444';
        return (
          <div key={item.label}>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm font-medium text-slate-700">{item.label}</span>
              <span className="text-sm font-semibold text-slate-500">
                {item.score}/{item.maxScore}
              </span>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${pct}%`,
                  backgroundColor: color,
                  transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
