import { useId, useState, type ReactNode } from "react";

export type Tone = "sky" | "violet" | "mint" | "amber";

export function Stage({ label, children, width = 640, height = 300 }: {
  label: string;
  children: ReactNode;
  width?: number;
  height?: number;
}) {
  return (
    <svg className="lab-diagram" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

export function Flow({
  from, to, tone = "sky", active = false, pulse = false, value, path,
}: {
  from: [number, number];
  to: [number, number];
  tone?: Tone;
  active?: boolean;
  pulse?: boolean;
  value?: string | number;
  path?: string;
}) {
  const marker = useId();
  const [x, y] = from;
  const [endX, endY] = to;
  const controlX = (x + endX) / 2;
  const route = path ?? `M ${x} ${y} C ${controlX} ${y}, ${controlX} ${endY}, ${endX} ${endY}`;

  return (
    <g className={`lab-tone-${tone}`} aria-hidden="true">
      <defs>
        <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9" fill="none" stroke={active ? "currentColor" : "#6e8ba9"} strokeWidth="1.6" strokeLinecap="round" />
        </marker>
      </defs>
      <path
        d={route}
        className={`lab-wire ${active ? "lab-wire-active" : ""} ${pulse ? "lab-wire-pulse" : ""}`}
        markerEnd={`url(#${marker})`}
        pathLength={100}
      />
      {pulse && (
        <g className="lab-travel" style={{ offsetPath: `path("${route}")` }}>
          {value === undefined ? (
            <circle r="4.5" fill="currentColor" />
          ) : (
            <>
              <rect x="-23" y="-12" width="46" height="24" rx="7" fill="currentColor" />
              <text className="lab-travel-text" y="4">{value}</text>
            </>
          )}
        </g>
      )}
    </g>
  );
}

export function ValueTile({ x, y, label, value, tone = "sky", changed, width = 104, height = 57 }: {
  x: number;
  y: number;
  label: string;
  value: string | number | null;
  tone?: Tone;
  changed?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} className={`lab-tone-${tone}`}>
      <rect className={`lab-node ${value === null ? "lab-node-empty" : ""}`} width={width} height={height} rx="12" />
      <text x={width / 2} y="19" className="lab-node-label">{label}</text>
      <text key={value} x={width / 2} y={height - 9} className={`lab-node-value ${changed ? "lab-value-enter" : ""}`}>
        {value ?? "—"}
      </text>
    </g>
  );
}

export function NumberControl({ name, value, onChange, limit = 999, tone = "sky" }: {
  name: string;
  value: number;
  onChange: (value: number) => void;
  limit?: number;
  tone?: Tone;
}) {
  const [empty, setEmpty] = useState(false);

  return (
    <label className={`lab-number lab-tone-${tone}`}>
      <span>{name}</span>
      <input
        type="number"
        min={-limit}
        max={limit}
        value={empty ? "" : value}
        onBlur={() => setEmpty(false)}
        onChange={(event) => {
          const next = event.currentTarget.valueAsNumber;
          setEmpty(Number.isNaN(next));
          onChange(Number.isNaN(next) ? value : next);
        }}
      />
    </label>
  );
}
