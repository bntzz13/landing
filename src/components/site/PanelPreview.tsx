import { LayoutDashboard, FileText, FolderOpen, AlertTriangle, CalendarClock, BarChart3, Settings } from "lucide-react";
import { AntebicSymbol } from "@/components/brand/Logo";
import type { SiteDictionary } from "@/i18n/site";

/**
 * Static, lightweight preview of ANTEBIC Operations for marketing pages.
 * Rendered in HTML/SVG (no screenshot) so it stays sharp and translatable.
 * All figures are fictitious and labelled as such.
 */
export function PanelPreview({ t, demoLabel }: { t: SiteDictionary["preview"]; demoLabel: string }) {
  const kpiValues = ["128", "9", "23"];
  const bars = [38, 52, 46, 61, 57, 72, 66, 80, 74, 88, 79, 94];
  const statusColors = ["bg-teal-400", "bg-violet-400", "bg-sky-400", "bg-amber-400"];
  const statusShare = [46, 24, 18, 12];
  const icons = [LayoutDashboard, FileText, FolderOpen, AlertTriangle, CalendarClock, BarChart3, Settings];

  return (
    <div className="relative" aria-label={t.window} role="img">
      <div className="absolute -inset-4 rounded-[28px] sm:-inset-6 bg-gradient-to-br from-violet-500/20 via-transparent to-teal-500/15 blur-2xl" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-night-900 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
        {/* window bar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-night-850 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </div>
          <span className="text-[11px] text-slate-500">{t.window}</span>
          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium text-amber-400">{demoLabel}</span>
        </div>
        <div className="flex">
          {/* sidebar */}
          <div className="hidden w-14 shrink-0 flex-col items-center gap-3 border-r border-white/[0.06] bg-night-950/60 py-4 sm:flex" aria-hidden>
            <AntebicSymbol className="mb-2 h-6 w-6" />
            {icons.map((Icon, i) => (
              <span key={i} className={`flex h-8 w-8 items-center justify-center rounded-lg ${i === 0 ? "bg-violet-500/15 text-violet-300" : "text-slate-500"}`}>
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
          {/* content */}
          <div className="min-w-0 flex-1 space-y-3 p-3 sm:p-4">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {t.kpis.map((k, i) => (
                <div key={k} className="rounded-xl border border-white/[0.07] bg-night-850 p-2.5 sm:p-3">
                  <p className="truncate text-[10px] text-slate-400 sm:text-[11px]">{k}</p>
                  <p className="mt-1 font-display text-lg font-bold text-paper sm:text-2xl">{kpiValues[i]}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-5">
              <div className="rounded-xl border border-white/[0.07] bg-night-850 p-3 sm:col-span-3">
                <div className="flex h-28 items-end gap-1.5">
                  {bars.map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-violet-600/60 to-violet-400/90" style={{ height: `${h}%`, opacity: 0.55 + i * 0.035 }} />
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-night-850 p-3 sm:col-span-2">
                <p className="text-[11px] text-slate-400">{t.statusTitle}</p>
                <div className="mt-3 flex h-2 overflow-hidden rounded-full">
                  {statusShare.map((s, i) => (
                    <span key={i} className={statusColors[i]} style={{ width: `${s}%` }} />
                  ))}
                </div>
                <ul className="mt-3 space-y-1.5">
                  {t.statuses.map((s, i) => (
                    <li key={s} className="flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-2 text-slate-300">
                        <span className={`h-1.5 w-1.5 rounded-full ${statusColors[i]}`} />
                        {s}
                      </span>
                      <span className="tabular-nums text-slate-500">{statusShare[i]}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-night-850 p-3">
              <p className="text-[11px] text-slate-400">{t.activityTitle}</p>
              <ul className="mt-2 divide-y divide-white/[0.05]">
                {t.activity.map((a, i) => (
                  <li key={a} className="flex items-center justify-between gap-3 py-1.5 text-[12px]">
                    <span className="flex min-w-0 items-center gap-2 text-slate-200">
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${["bg-violet-400", "bg-amber-400", "bg-teal-400"][i]}`} />
                      <span className="truncate">{a}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-500">FV-2026-04{12 + i * 7}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
