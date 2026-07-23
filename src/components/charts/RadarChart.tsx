import type { SkillCategoryStat } from '@/types';

interface RadarChartProps {
  stats: SkillCategoryStat[];
  size?: number;
}

export function RadarChart({ stats, size = 280 }: RadarChartProps) {
  const center = size / 2;
  const radius = size * 0.36;
  const labelRadius = radius + 24;
  const axes = stats.slice(0, 8);
  const angleStep = (Math.PI * 2) / Math.max(axes.length, 1);

  const pointAt = (index: number, r: number) => {
    const angle = -Math.PI / 2 + index * angleStep;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const rings = [0.25, 0.5, 0.75, 1];

  const dataPoints = axes.map((stat, i) => {
    const ratio = stat.total > 0 ? stat.matched / stat.total : 0;
    return pointAt(i, radius * ratio);
  });

  const dataPath = axes.length > 2
    ? `M ${dataPoints.map((p) => `${p.x} ${p.y}`).join(' L ')} Z`
    : '';

  return (
    <div className="flex justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {rings.map((ratio, ringIdx) => {
          const ringPoints = axes.map((_, i) => pointAt(i, radius * ratio));
          const path =
            axes.length > 2
              ? `M ${ringPoints.map((p) => `${p.x} ${p.y}`).join(' L ')} Z`
              : '';
          return (
            <path
              key={ringIdx}
              d={path}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth={1}
            />
          );
        })}

        {axes.map((_, i) => {
          const p = pointAt(i, radius);
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={p.x}
              y2={p.y}
              stroke="#e2e8f0"
              strokeWidth={1}
            />
          );
        })}

        {dataPath && (
          <>
            <path
              d={dataPath}
              fill="rgba(59, 130, 246, 0.15)"
              stroke="#3b82f6"
              strokeWidth={2}
              style={{ transition: 'all 0.8s ease' }}
            />
            {dataPoints.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#3b82f6" />
            ))}
          </>
        )}

        {axes.map((stat, i) => {
          const p = pointAt(i, labelRadius);
          const shortLabel = stat.category.length > 10
            ? stat.category.slice(0, 9) + '…'
            : stat.category;
          return (
            <text
              key={i}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-500 font-medium"
              style={{ fontSize: 10 }}
            >
              {shortLabel}
            </text>
          );
        })}

        <circle cx={center} cy={center} r={3} fill="#cbd5e1" />
      </svg>
    </div>
  );
}
