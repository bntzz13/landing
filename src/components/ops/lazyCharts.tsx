"use client";

import dynamic from "next/dynamic";

/**
 * Recharts is heavy; load it only after the screen is interactive.
 * The placeholder keeps the chart's height so the layout does not jump.
 */
const placeholder = (height = 240) =>
  function ChartPlaceholder() {
    return <div className="animate-pulse rounded-lg bg-white/[0.03]" style={{ height }} aria-hidden />;
  };

export const TrendArea = dynamic(() => import("./recharts").then((m) => m.TrendArea), { ssr: false, loading: placeholder(240) });
export const TrendLine = dynamic(() => import("./recharts").then((m) => m.TrendLine), { ssr: false, loading: placeholder(240) });
export const Bars = dynamic(() => import("./recharts").then((m) => m.Bars), { ssr: false, loading: placeholder(200) });
