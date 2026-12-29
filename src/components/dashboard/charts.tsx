/** Small hand-rolled SVG charts for the illustrative dashboards. */

const points = (data: number[]) => {
  const max = Math.max(...data) * 1.1;
  return data.map((v, i) => [(i / (data.length - 1)) * 300, 100 - (v / max) * 100] as const);
};

export function AreaChart({ data, label }: { data: number[]; label: string }) {
  const pts = points(data);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label={label} className="h-full w-full overflow-visible">
      {[25, 50, 75].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} className="stroke-border" vectorEffect="non-scaling-stroke" />)}
      <path d={`${line} L300 100 L0 100Z`} fill="var(--series-1)" opacity="0.12" />
      <path d={line} pathLength={1} fill="none" stroke="var(--series-1)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      {pts.map(([x], i) => (
        <rect key={i} x={x - 300 / data.length / 2} y="0" width={300 / data.length} height="100" fill="transparent">
          <title>{`${label}: ${data[i]}`}</title>
        </rect>
      ))}
    </svg>
  );
}

export function BarChart({ data, label }: { data: number[]; label: string }) {
  const max = Math.max(...data);
  return (
    <div role="img" aria-label={label} className="flex h-full items-end gap-1">
      {data.map((v, i) => (
        <span key={i} title={`${label}: ${v}`} className="group/bar flex h-full flex-1 items-end">
          <span
            className="w-full rounded-t-[4px] bg-(--series-1) transition-[height,opacity] duration-500 group-hover/bar:opacity-70"
            style={{ height: `${(v / max) * 100}%` }}
          />
        </span>
      ))}
    </div>
  );
}

export function Donut({ parts, label }: { parts: { name: string; value: number }[]; label: string }) {
  const offsets = parts.map((_, i) => parts.slice(0, i).reduce((sum, p) => sum + p.value, 0));
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 42 42" role="img" aria-label={label} className="size-20 shrink-0 -rotate-90">
        {parts.map((p, i) => (
          <circle
            key={p.name} cx="21" cy="21" r="15.915" fill="none" strokeWidth="6"
            stroke={`var(--series-${i + 1})`}
            strokeDasharray={`${p.value - 1.2} ${101.2 - p.value}`}
            strokeDashoffset={-offsets[i]}
          >
            <title>{`${p.name}: ${p.value}%`}</title>
          </circle>
        ))}
      </svg>
      <ul className="min-w-0 flex-1 space-y-0.5 text-[0.65rem]">
        {parts.map((p, i) => (
          <li key={p.name} className="flex items-center gap-1.5">
            <span className="size-2 shrink-0 rounded-full" style={{ background: `var(--series-${i + 1})` }} />
            <span className="truncate text-muted">{p.name}</span>
            <span className="ml-auto font-semibold">{p.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
