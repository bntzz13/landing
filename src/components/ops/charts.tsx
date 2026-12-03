"use client";

import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, type TooltipContentProps,
} from "recharts";
import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Chart palette validated for the dark panel surface (#0B112A):
 * lightness band, chroma floor, CVD separation and contrast all pass.
 */
export const series = { violet: "#795BFF", teal: "#14A08D", blue: "#4A8FE6", amber: "#C98C25", rose: "#E2526C" } as const;

const axis = { stroke: "transparent", tick: { fill: "#8E97B5", fontSize: 11 }, tickLine: false } as const;
const grid = <CartesianGrid stroke="rgba(244,245,250,0.06)" vertical={false} />;

function TooltipBox({ active, payload, label, unit, format }: Partial<TooltipContentProps<number, string>> & { unit?: string; format?: (v: number) => string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="min-w-[150px] rounded-lg border border-white/10 bg-night-800/95 px-3 py-2.5 text-xs shadow-xl backdrop-blur">
      {label !== undefined && <p className="mb-1.5 font-medium text-paper">{label}</p>}
      <ul className="space-y-1">
        {payload.map((p) => (
          <li key={String(p.dataKey)} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 text-slate-300">
              <span className="h-2 w-2 rounded-sm" style={{ background: p.color }} />
              {p.name}
            </span>
            <span className="font-medium tabular-nums text-paper">
              {format ? format(Number(p.value)) : p.value}
              {unit ? ` ${unit}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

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

type Row = Record<string, string | number>;
type SeriesDef = { key: string; label: string; color: string };

export function TrendArea({ data, xKey, lines, height = 240, unit }: { data: Row[]; xKey: string; lines: SeriesDef[]; height?: number; unit?: string }) {
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <defs>
            {lines.map((l) => (
              <linearGradient key={l.key} id={`fill-${l.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={l.color} stopOpacity={0.28} />
                <stop offset="100%" stopColor={l.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          {grid}
          <XAxis dataKey={xKey} {...axis} />
          <YAxis allowDecimals={false} {...axis} width={44} />
          <Tooltip content={(p) => <TooltipBox {...(p as TooltipContentProps<number, string>)} unit={unit} />} cursor={{ stroke: "rgba(244,245,250,0.25)", strokeDasharray: "3 3" }} />
          {lines.map((l) => (
            <Area key={l.key} type="monotone" dataKey={l.key} name={l.label} stroke={l.color} strokeWidth={2} fill={`url(#fill-${l.key})`} activeDot={{ r: 4, stroke: "#0B112A", strokeWidth: 2 }} dot={false} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TrendLine({ data, xKey, lines, height = 240 }: { data: Row[]; xKey: string; lines: SeriesDef[]; height?: number }) {
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          {grid}
          <XAxis dataKey={xKey} {...axis} />
          <YAxis allowDecimals={false} {...axis} width={44} />
          <Tooltip content={(p) => <TooltipBox {...(p as TooltipContentProps<number, string>)} />} cursor={{ stroke: "rgba(244,245,250,0.25)", strokeDasharray: "3 3" }} />
          {lines.map((l) => (
            <Line key={l.key} type="monotone" dataKey={l.key} name={l.label} stroke={l.color} strokeWidth={2} dot={{ r: 3.5, fill: l.color, stroke: "#0B112A", strokeWidth: 2 }} activeDot={{ r: 5, stroke: "#0B112A", strokeWidth: 2 }} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Bars({ data, xKey, bars, height = 240, layout = "vertical", stacked, format, unit }: { data: Row[]; xKey: string; bars: SeriesDef[]; height?: number; layout?: "vertical" | "horizontal"; stacked?: boolean; format?: (v: number) => string; unit?: string }) {
  const horizontal = layout === "horizontal";
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout={horizontal ? "vertical" : "horizontal"} margin={{ top: 8, right: 12, left: horizontal ? 0 : -18, bottom: 0 }} barCategoryGap={horizontal ? 6 : "22%"}>
          <CartesianGrid stroke="rgba(244,245,250,0.06)" vertical={horizontal} horizontal={!horizontal} />
          {horizontal ? (
            <>
              <XAxis type="number" allowDecimals={false} {...axis} />
              <YAxis type="category" dataKey={xKey} {...axis} width={168} interval={0} tick={{ fill: "#8E97B5", fontSize: 11.5, width: 160 }} />
            </>
          ) : (
            <>
              <XAxis dataKey={xKey} {...axis} interval={0} />
              <YAxis allowDecimals={false} {...axis} width={44} />
            </>
          )}
          <Tooltip content={(p) => <TooltipBox {...(p as TooltipContentProps<number, string>)} format={format} unit={unit} />} cursor={{ fill: "rgba(244,245,250,0.04)" }} />
          {bars.map((b, i) => (
            <Bar
              key={b.key}
              dataKey={b.key}
              name={b.label}
              fill={b.color}
              stackId={stacked ? "s" : undefined}
              stroke="#0B112A"
              strokeWidth={stacked ? 1 : 0}
              radius={stacked ? (i === bars.length - 1 ? (horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]) : 0) : horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
              maxBarSize={horizontal ? 18 : 36}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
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
