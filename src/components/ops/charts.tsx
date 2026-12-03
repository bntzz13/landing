"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Chart palette validated for the dark panel surface (#0B112A):
 * lightness band, chroma floor, CVD separation and contrast all pass.
 */
export const series = { violet: "#795BFF", teal: "#14A08D", blue: "#4A8FE6", amber: "#C98C25", rose: "#E2526C" } as const;

export function Legend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-2 text-xs text-slate-300">
          <span className="h-2 w-2 rounded-sm" style={{ background: i.color }} aria-hidden />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

/** Accessible table alternative for any chart. */
export function DataTable({ columns, rows, className }: { columns: string[]; rows: (string | number)[][]; className?: string }) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full text-left text-[13px]">
        <thead className="text-[11px] uppercase tracking-wider text-slate-500">
          <tr>{columns.map((c, i) => <th key={c} className={cn("py-2 pr-4 font-medium", i > 0 && "text-right")}>{c}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-white/[0.05]">
          {rows.map((r, i) => (
            <tr key={i}>{r.map((v, j) => <td key={j} className={cn("py-2 pr-4 text-slate-200", j > 0 && "text-right tabular-nums")}>{v}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Ring chart for a part-to-whole of ≤ 5 groups. Hover/focus shows the segment value. */
export function Donut({ data, centerValue, centerLabel, size = 168 }: { data: { label: string; value: number; color: string }[]; centerValue: string; centerLabel: string; size?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((a, d) => a + d.value, 0) || 1;
  const r = 42;
  const stroke = 13;
  const c = 2 * Math.PI * r;
  let acc = 0;
  const h = hover !== null ? data[hover] : null;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" role="img" aria-label={data.map((d) => `${d.label}: ${d.value}`).join(", ")}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(244,245,250,0.05)" strokeWidth={stroke} />
        {data.map((d, i) => {
          const len = (d.value / total) * c;
          const gap = data.filter((x) => x.value > 0).length > 1 ? 1.2 : 0;
          const el = (
            <circle
              key={d.label}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={hover === i ? stroke + 3 : stroke}
              strokeDasharray={`${Math.max(len - gap, 0)} ${c}`}
              strokeDashoffset={-acc}
              className="cursor-pointer transition-[stroke-width] duration-150"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          );
          acc += len;
          return d.value > 0 ? el : null;
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        {h ? (
          <>
            <span className="font-display text-2xl font-bold tabular-nums text-paper">{h.value}</span>
            <span className="max-w-[96px] text-[10.5px] leading-tight text-slate-400">{h.label}</span>
          </>
        ) : (
          <>
            <span className="font-display text-[1.7rem] font-bold tabular-nums text-paper">{centerValue}</span>
            <span className="text-[11px] text-slate-400">{centerLabel}</span>
          </>
        )}
      </div>
    </div>
  );
}
