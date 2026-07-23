import { CATEGORY_COLORS } from '@/data/skills';
import type { Skill } from '@/types';

interface DonutChartProps {
  matched: Skill[];
  missing: Skill[];
  size?: number;
}

export function DonutChart({ matched, missing, size = 220 }: DonutChartProps) {
  const total = matched.length + missing.length;
  const matchedPct = total > 0 ? matched.length / total : 0;
  const radius = size * 0.4;
  const strokeWidth = size * 0.13;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  const matchedLength = circumference * matchedPct;
  const missingLength = circumference - matchedLength;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={CATEGORY_COLORS.Programming}
          strokeWidth={strokeWidth}
          strokeDasharray={`${matchedLength} ${circumference}`}
          strokeDashoffset={0}
          transform={`rotate(-90 ${center} ${center})`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.8s ease' }}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={CATEGORY_COLORS.Cloud}
          strokeWidth={strokeWidth}
          strokeDasharray={`${missingLength} ${circumference}`}
          strokeDashoffset={-matchedLength}
          transform={`rotate(-90 ${center} ${center})`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.8s ease' }}
        />
        <text
          x={center}
          y={center - 4}
          textAnchor="middle"
          className="fill-slate-900 font-bold"
          style={{ fontSize: size * 0.16 }}
        >
          {Math.round(matchedPct * 100)}%
        </text>
        <text
          x={center}
          y={center + size * 0.08}
          textAnchor="middle"
          className="fill-slate-400 font-medium"
          style={{ fontSize: size * 0.05 }}
        >
          Matched
        </text>
      </svg>
      <div className="flex gap-4 mt-1">
        <Legend color={CATEGORY_COLORS.Programming} label={`Matched (${matched.length})`} />
        <Legend color={CATEGORY_COLORS.Cloud} label={`Missing (${missing.length})`} />
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-xs text-slate-500 font-medium">{label}</span>
    </div>
  );
}
