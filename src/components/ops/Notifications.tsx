"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bell, CalendarClock, AlertTriangle } from "lucide-react";
import { useOps } from "@/features/ops/state/OpsProvider";
import { relDay, todayISO, tx } from "@/features/ops/lib/format";
import { opsBase } from "@/i18n/routes";
import { cn } from "@/lib/cn";

type Alert = { key: string; href: string; kind: "followUpOverdue" | "followUpToday" | "incident"; code: string; detail: string; date: string };

/** Top-bar alerts derived from demo data: follow-ups due and incident actions due. */
export function Notifications() {
  const { t, locale, state, index } = useOps();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const base = opsBase(locale);

  const alerts = useMemo<Alert[]>(() => {
    const today = todayISO();
    const list: Alert[] = [];
    for (const f of state.followUps) {
      const inv = index.invoices.get(f.invoiceId);
      if (!inv || inv.status !== "submitted" || f.nextFollowUp > today) continue;
      list.push({
        key: `f-${f.invoiceId}`,
        href: `${base}/invoices/${inv.id}`,
        kind: f.nextFollowUp < today ? "followUpOverdue" : "followUpToday",
        code: inv.number,
        detail: index.clients.get(inv.clientId)?.name ?? "",
        date: f.nextFollowUp,
      });
    }
    for (const i of state.incidents) {
      if (i.status === "resolved" || !i.nextActionDate || i.nextActionDate > today) continue;
      list.push({ key: `i-${i.id}`, href: `${base}/incidents?open=${i.id}`, kind: "incident", code: i.code, detail: tx(i.nextAction, locale), date: i.nextActionDate });
    }
    return list.sort((a, b) => a.date.localeCompare(b.date));
  }, [state, index, base, locale]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const label = { followUpOverdue: t.app.notifFollowUpOverdue, followUpToday: t.app.notifFollowUpToday, incident: t.app.notifIncidentAction };
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${t.app.notifications} (${alerts.length})`}
        className="relative rounded-lg p-2 text-slate-300 hover:bg-white/[0.06] hover:text-paper"
      >
        <Bell className="h-[18px] w-[18px]" strokeWidth={1.8} />
        {alerts.length > 0 && (
          <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-semibold tabular-nums text-white">
            {alerts.length > 9 ? "9+" : alerts.length}
          </span>
        )}
      </button>
      {open && (
        <div role="dialog" aria-label={t.app.notificationsTitle} className="animate-pop fixed inset-x-3 top-[60px] z-50 overflow-hidden rounded-xl border border-white/10 bg-night-800 shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-11 sm:w-[360px]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
            <p className="text-[13.5px] font-semibold text-paper">{t.app.notificationsTitle}</p>
            <span className="text-[12px] tabular-nums text-slate-400">{alerts.length}</span>
          </div>
          {alerts.length === 0 ? (
            <p className="px-4 py-8 text-center text-[13px] text-slate-400">{t.app.notificationsEmpty}</p>
          ) : (
            <ul className="max-h-[360px] divide-y divide-white/[0.05] overflow-y-auto">
              {alerts.map((a) => {
                const Icon = a.kind === "incident" ? AlertTriangle : CalendarClock;
                return (
                  <li key={a.key}>
                    <Link href={a.href} onClick={() => setOpen(false)} className="flex gap-3 px-4 py-3 hover:bg-white/[0.04]">
                      <span className={cn("mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg", a.kind === "followUpOverdue" ? "bg-rose-400/15 text-rose-400" : a.kind === "incident" ? "bg-amber-400/15 text-amber-400" : "bg-violet-500/15 text-violet-300")}>
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-[12.5px] font-medium text-paper">{label[a.kind]}</span>
                          <span className="shrink-0 text-[11px] text-slate-500">{relDay(a.date, t.common)}</span>
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] text-slate-400"><span className="font-mono text-slate-300">{a.code}</span> · {a.detail}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          <Link href={`${base}/follow-up`} onClick={() => setOpen(false)} className="block border-t border-white/[0.07] px-4 py-2.5 text-center text-[12.5px] font-medium text-violet-300 hover:bg-white/[0.04]">
            {t.app.notificationsAll}
          </Link>
        </div>
      )}
    </div>
  );
}
