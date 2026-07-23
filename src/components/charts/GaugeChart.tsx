interface GaugeChartProps {
  value: number;
  label: string;
  size?: number;
}

export function GaugeChart({ value, label, size = 200 }: GaugeChartProps) {
  const radius = size * 0.38;
  const strokeWidth = size * 0.09;
  const center = size / 2;
  const startAngle = -90;
  const endAngle = 90;
  const angleRange = endAngle - startAngle;
  const valueAngle = startAngle + (value / 100) * angleRange;

  const polarToCartesian = (angle: number, r: number = radius) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: center + r * Math.cos(rad),
      y: center + r * Math.sin(rad),
    };
  };

  const start = polarToCartesian(startAngle);
  const end = polarToCartesian(endAngle);
  const valueEnd = polarToCartesian(valueAngle);

  const trackPath = `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y}`;
  const valuePath = `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${valueEnd.x} ${valueEnd.y}`;

  const color = value >= 80 ? '#10b981' : value >= 60 ? '#f59e0b' : value >= 40 ? '#f97316' : '#ef4444';

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size * 0.62} viewBox={`0 0 ${size} ${size * 0.62}`}>
        <path d={trackPath} fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth} strokeLinecap="round" />
        <path
          d={valuePath}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          style={{ transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />
        <text
          x={center}
          y={center - 8}
          textAnchor="middle"
          className="fill-slate-900 font-bold"
          style={{ fontSize: size * 0.18 }}
        >
          {value}
        </text>
        <text
          x={center}
          y={center + size * 0.06}
          textAnchor="middle"
          className="fill-slate-400 font-medium"
          style={{ fontSize: size * 0.06 }}
        >
          / 100
        </text>
      </svg>
      <span className="text-sm font-medium text-slate-500 -mt-1">{label}</span>
    </div>
  );
}
