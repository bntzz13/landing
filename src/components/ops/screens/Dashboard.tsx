"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FileText, ScanSearch, AlertTriangle, FolderOpen, BadgeCheck, CalendarClock, ArrowRight, Table2, BarChart3 } from "lucide-react";
import { useOps } from "@/features/ops/state/OpsProvider";
import { invoiceStatuses } from "@/features/ops/domain/types";
import { daysFromToday, fmt, lastMonths, monthKey, monthLabel, money, num, relDay, relTime, todayISO, date } from "@/features/ops/lib/format";
import { opsBase } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Card, PageHeader, invoiceStatusFill } from "../ui";
import { DataTable, Legend, TrendArea, series } from "../charts";
import { describeEvent, eventDot } from "../history";

export function Dashboard() {
  const { state, index, t, locale } = useOps();
  const base = opsBase(locale);
  const [tableView, setTableView] = useState(false);
  const d = t.dashboard;

  const m = useMemo(() => {
    const thisMonth = todayISO().slice(0, 7);
    const inv = state.invoices;
    const openInc = state.incidents.filter((i) => i.status !== "resolved");
    const openStatuses = new Set(["received", "inReview", "docsPending", "issueDetected", "rejected"]);
    const pendingDocs = state.documents.filter((doc) => doc.status !== "validated" && openStatuses.has(index.invoices.get(doc.invoiceId)?.status ?? ""));
    const deadlines = [
      ...inv
        .filter((i) => !["accepted", "closed"].includes(i.status))
        .map((i) => ({ kind: "invoice" as const, date: i.dueDate, inv: i })),
      ...state.followUps
        .filter((f) => index.invoices.get(f.invoiceId)?.status === "submitted")
        .map((f) => ({ kind: "follow" as const, date: f.nextFollowUp, inv: index.invoices.get(f.invoiceId)! })),
    ]
      .filter((x) => {
        const n = daysFromToday(x.date);
        return n <= 14 && (x.kind === "follow" || n >= 0);
      })
      .sort((a, b) => a.date.localeCompare(b.date));

    const months = lastMonths(6);
    const acceptedAt = new Map<string, string>();
    state.history.forEach((h) => h.kind === "status" && h.to === "accepted" && acceptedAt.set(h.invoiceId, h.at));
    const evolution = months.map((k) => ({
      month: monthLabel(k, locale),
      registered: inv.filter((i) => monthKey(i.issueDate) === k).length,
      accepted: [...acceptedAt.values()].filter((at) => monthKey(at) === k).length,
    }));
    const distribution = invoiceStatuses.map((s) => ({ s, n: inv.filter((i) => i.status === s).length }));
    return {
      total: inv.length,
      monthCount: inv.filter((i) => monthKey(i.issueDate) === thisMonth).length,
      toReview: inv.filter((i) => i.status === "received" || i.status === "inReview").length,
      openInc: openInc.length,
      highInc: openInc.filter((i) => i.priority === "high" || i.priority === "critical").length,
      pendingDocs: pendingDocs.length,
      pendingDocFiles: new Set(pendingDocs.map((x) => x.invoiceId)).size,
      accepted: inv.filter((i) => i.status === "accepted" || i.status === "closed").length,
      deadlines,
      evolution,
      distribution,
    };
  }, [state, index, locale]);

  const kpis = [
    { label: d.kpi.registered, value: m.total, hint: fmt(d.kpi.registeredHint, { n: m.monthCount }), icon: FileText, href: `${base}/invoices`, accent: "text-violet-300" },
    { label: d.kpi.toReview, value: m.toReview, hint: d.kpi.toReviewHint, icon: ScanSearch, href: `${base}/invoices?status=inReview`, accent: "text-sky-300" },
    { label: d.kpi.openIncidents, value: m.openInc, hint: fmt(d.kpi.openIncidentsHint, { n: m.highInc }), icon: AlertTriangle, href: `${base}/incidents`, accent: "text-amber-300" },
    { label: d.kpi.docsPending, value: m.pendingDocs, hint: fmt(d.kpi.docsPendingHint, { n: m.pendingDocFiles }), icon: FolderOpen, href: `${base}/documents?status=open`, accent: "text-orange-300" },
    { label: d.kpi.accepted, value: m.accepted, hint: d.kpi.acceptedHint, icon: BadgeCheck, href: `${base}/invoices?status=accepted`, accent: "text-teal-300" },
    { label: d.kpi.deadlines, value: m.deadlines.length, hint: d.kpi.deadlinesHint, icon: CalendarClock, href: `${base}/follow-up`, accent: "text-rose-300" },
  ];
  const maxDist = Math.max(...m.distribution.map((x) => x.n), 1);

  return (
    <>
      <PageHeader title={d.title} subtitle={d.subtitle} />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => (
          <Link key={k.label} href={k.href} className="group rounded-xl border border-white/[0.07] bg-night-850/80 p-4 transition-colors hover:border-white/15 hover:bg-night-800">
            <div className="flex items-center justify-between">
              <p className="text-[12.5px] leading-tight text-slate-400">{k.label}</p>
              <k.icon className={cn("h-4 w-4 shrink-0", k.accent)} strokeWidth={1.8} />
            </div>
            <p className="mt-3 font-display text-[1.9rem] font-bold leading-none tabular-nums text-paper">{num(k.value, locale)}</p>
            <p className="mt-2 truncate text-[11.5px] text-slate-500 group-hover:text-slate-400">{k.hint}</p>
          </Link>
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title={d.evolution}
          desc={d.evolutionDesc}
          actions={
            <button onClick={() => setTableView((v) => !v)} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-white/[0.06] hover:text-paper">
              {tableView ? <BarChart3 className="h-3.5 w-3.5" /> : <Table2 className="h-3.5 w-3.5" />}
              {tableView ? d.chartView : d.tableView}
            </button>
          }
        >
          {tableView ? (
            <DataTable columns={[d.month, d.seriesRegistered, d.seriesAccepted]} rows={m.evolution.map((r) => [r.month, r.registered, r.accepted])} />
          ) : (
            <>
              <Legend items={[{ label: d.seriesRegistered, color: series.violet }, { label: d.seriesAccepted, color: series.teal }]} />
              <div className="mt-3">
                <TrendArea data={m.evolution} xKey="month" lines={[{ key: "registered", label: d.seriesRegistered, color: series.violet }, { key: "accepted", label: d.seriesAccepted, color: series.teal }]} />
              </div>
            </>
          )}
        </Card>

        <Card title={d.distribution} desc={d.distributionDesc}>
          <ul className="space-y-2.5">
            {m.distribution.map(({ s, n }) => (
              <li key={s}>
                <Link href={`${base}/invoices?status=${s}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 rounded-md">
                  <span className="text-[13px] text-slate-300 group-hover:text-paper">{t.invoiceStatus[s]}</span>
                  <span className="text-[13px] font-medium tabular-nums text-paper">{n}</span>
                  <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                    <span className="block h-full rounded-full transition-[width] duration-700" style={{ width: `${(n / maxDist) * 100}%`, background: invoiceStatusFill[s] }} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-5">
        <Card className="xl:col-span-3" title={d.activity} bodyClass="p-0" actions={<Link href={`${base}/invoices`} className="text-xs text-slate-400 hover:text-paper">{d.viewAll}</Link>}>
          <ul className="divide-y divide-white/[0.05]">
            {state.history.slice(0, 9).map((e) => {
              const inv = index.invoices.get(e.invoiceId);
              const user = index.users.get(e.userId);
              return (
                <li key={e.id}>
                  <Link href={`${base}/invoices/${e.invoiceId}`} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-white/[0.02]">
                    <span className={cn("h-2 w-2 shrink-0 rounded-full", eventDot[e.kind])} aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] text-slate-200">{describeEvent(e, t)}</p>
                      <p className="truncate text-xs text-slate-500">
                        <span className="font-mono">{inv?.number}</span> · {inv ? index.clients.get(inv.clientId)?.name : ""} {user ? `· ${user.name}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500">{relTime(e.at, t.common)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="xl:col-span-2" title={d.deadlines} bodyClass="p-0" actions={<Link href={`${base}/follow-up`} className="text-xs text-slate-400 hover:text-paper">{d.viewAll}</Link>}>
          {m.deadlines.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-slate-400">{d.deadlinesEmpty}</p>
          ) : (
            <ul className="max-h-[440px] divide-y divide-white/[0.05] overflow-y-auto">
              {m.deadlines.slice(0, 12).map((x) => {
                const n = daysFromToday(x.date);
                return (
                  <li key={`${x.kind}-${x.inv.id}`}>
                    <Link href={x.kind === "follow" ? `${base}/follow-up` : `${base}/invoices/${x.inv.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02]">
                      <div className={cn("flex w-12 shrink-0 flex-col items-center rounded-lg border py-1", n < 0 ? "border-rose-400/30 bg-rose-400/10" : n === 0 ? "border-amber-400/30 bg-amber-400/10" : "border-white/10 bg-white/[0.03]")}>
                        <span className="text-[10px] uppercase text-slate-400">{date(x.date, locale, { month: "short" }).replace(".", "")}</span>
                        <span className="font-display text-base font-bold leading-none text-paper">{x.date.slice(8, 10)}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] text-slate-200">
                          <span className="font-mono">{x.inv.number}</span> · {index.clients.get(x.inv.clientId)?.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                          <span>{x.kind === "follow" ? d.followUpDue : d.invoiceDue}</span>·
                          <span className={cn(n < 0 && "text-rose-300", n === 0 && "text-amber-300")}>{relDay(x.date, t.common)}</span>
                        </p>
                      </div>
                      <span className="hidden text-right text-xs tabular-nums text-slate-400 sm:block">{money(x.inv.amount, locale, true)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>

      <div className="mt-4 flex items-center justify-end">
        <Link href={`${base}/reports`} className="inline-flex items-center gap-1.5 text-[13px] text-slate-400 hover:text-paper">
          {t.nav.reports} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </>
  );
}
