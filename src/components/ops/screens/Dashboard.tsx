"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FileText, ScanSearch, AlertTriangle, FolderOpen, BadgeCheck, CalendarClock, ArrowRight, Table2, BarChart3, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useOps } from "@/features/ops/state/OpsProvider";
import { type InvoiceStatus } from "@/features/ops/domain/types";
import { daysFromToday, fmt, lastMonths, monthKey, monthLabel, money, num, relDay, relTime, todayISO, date } from "@/features/ops/lib/format";
import { opsBase } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Card, PageHeader } from "../ui";
import { DataTable, Donut, Legend, series } from "../charts";
import { TrendArea } from "../lazyCharts";
import { describeEvent, eventDot } from "../history";

const kpiTone = {
  violet: { card: "border-violet-500/25 bg-gradient-to-br from-violet-500/[0.14] to-night-850/60 hover:border-violet-400/45", value: "text-paper" },
  warn: { card: "border-amber-400/20 bg-gradient-to-br from-amber-400/[0.10] to-night-850/60 hover:border-amber-400/40", value: "text-amber-300" },
  rose: { card: "border-rose-400/20 bg-gradient-to-br from-rose-400/[0.10] to-night-850/60 hover:border-rose-400/40", value: "text-rose-300" },
  teal: { card: "border-teal-500/25 bg-gradient-to-br from-teal-500/[0.12] to-night-850/60 hover:border-teal-400/45", value: "text-teal-300" },
  amber: { card: "border-white/[0.08] bg-night-850/80 hover:border-white/15", value: "text-paper" },
  slate: { card: "border-white/[0.08] bg-night-850/80 hover:border-white/15", value: "text-paper" },
};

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
    // Snapshot 30 days ago, reconstructed from the history (demo data only).
    const nowMs = Date.now();
    const pastMs = nowMs - 30 * 864e5;
    const prevMs = nowMs - 60 * 864e5;
    const statusAt = new Map<string, InvoiceStatus>();
    const history = [...state.history].filter((h) => h.kind === "status").sort((a, b) => a.at.localeCompare(b.at));
    inv.forEach((i) => new Date(i.createdAt).getTime() <= pastMs && statusAt.set(i.id, "received"));
    for (const h of history) {
      if (h.kind !== "status" || new Date(h.at).getTime() > pastMs || !statusAt.has(h.invoiceId)) continue;
      statusAt.set(h.invoiceId, h.to);
    }
    const past = [...statusAt.values()];
    const inWindow = (iso: string, from: number, to: number) => {
      const ms = new Date(iso).getTime();
      return ms > from && ms <= to;
    };
    const trend = {
      registered: { now: inv.filter((i) => inWindow(i.createdAt, pastMs, nowMs)).length, before: inv.filter((i) => inWindow(i.createdAt, prevMs, pastMs)).length },
      toReview: { before: past.filter((s) => s === "received" || s === "inReview").length },
      openInc: { before: state.incidents.filter((i) => new Date(i.createdAt).getTime() <= pastMs && (!i.resolvedAt || new Date(i.resolvedAt).getTime() > pastMs)).length },
      accepted: { before: past.filter((s) => s === "accepted" || s === "closed").length },
    };
    const groups: { key: keyof typeof t.dashboard.groups; statuses: InvoiceStatus[]; color: string }[] = [
      { key: "done", statuses: ["accepted", "closed"], color: series.teal },
      { key: "submitted", statuses: ["submitted"], color: series.violet },
      { key: "review", statuses: ["received", "inReview"], color: series.blue },
      { key: "docs", statuses: ["docsPending"], color: series.amber },
      { key: "issue", statuses: ["issueDetected", "rejected"], color: series.rose },
    ];
    const distribution = groups.map((g) => ({ ...g, n: inv.filter((i) => g.statuses.includes(i.status)).length }));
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
      trend,
    };
  }, [state, index, locale, t]);

  type Kpi = { label: string; value: number; before?: number; vs?: string; goodWhenUp?: boolean; hint?: string; icon: typeof FileText; href: string; tone: keyof typeof kpiTone };
  const kpis: Kpi[] = [
    { label: d.kpi.registered30, value: m.trend.registered.now, before: m.trend.registered.before, vs: d.kpi.registeredTrendVs, goodWhenUp: true, icon: FileText, href: `${base}/invoices`, tone: "violet" },
    { label: d.kpi.toReview, value: m.toReview, before: m.trend.toReview.before, vs: d.kpi.trendVs, goodWhenUp: false, icon: ScanSearch, href: `${base}/invoices?status=received,inReview`, tone: "warn" },
    { label: d.kpi.openIncidents, value: m.openInc, before: m.trend.openInc.before, vs: d.kpi.trendVs, goodWhenUp: false, icon: AlertTriangle, href: `${base}/incidents`, tone: "rose" },
    { label: d.kpi.accepted, value: m.accepted, before: m.trend.accepted.before, vs: d.kpi.trendVs, goodWhenUp: true, icon: BadgeCheck, href: `${base}/invoices?status=accepted,closed`, tone: "teal" },
    { label: d.kpi.docsPending, value: m.pendingDocs, hint: fmt(d.kpi.docsPendingHint, { n: m.pendingDocFiles }), icon: FolderOpen, href: `${base}/documents?status=open`, tone: "amber" },
    { label: d.kpi.deadlines, value: m.deadlines.length, hint: d.kpi.deadlinesHint, icon: CalendarClock, href: `${base}/follow-up`, tone: "slate" },
  ];
  const total = m.distribution.reduce((a, g) => a + g.n, 0);


  return (
    <>
      <PageHeader title={d.title} subtitle={d.subtitle} />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => {
          const tone = kpiTone[k.tone];
          const delta = k.before === undefined ? null : k.before === 0 ? null : Math.round(((k.value - k.before) / k.before) * 100);
          const good = delta !== null && delta !== 0 && (delta > 0) === k.goodWhenUp;
          return (
            <Link key={k.label} href={k.href} className={cn("group relative overflow-hidden rounded-xl border p-4 transition-colors", tone.card)}>
              <div className="flex items-start justify-between gap-2">
                <p className={cn("font-display text-[1.85rem] font-bold leading-none tabular-nums", tone.value)}>{num(k.value, locale)}</p>
                <k.icon className={cn("h-4 w-4 shrink-0 opacity-80", tone.value)} strokeWidth={1.8} />
              </div>
              <p className="mt-2.5 text-[12.5px] leading-tight text-slate-300">{k.label}</p>
              {k.before !== undefined ? (
                delta === null ? (
                  <p className="mt-1.5 truncate text-[11px] text-slate-500">{d.kpi.trendNone}</p>
                ) : (
                  <p className="mt-1.5 flex items-center gap-1 truncate text-[11px] text-slate-400">
                    <span className={cn("inline-flex items-center gap-0.5 font-semibold tabular-nums", delta === 0 ? "text-slate-300" : good ? "text-teal-400" : "text-rose-400")}>
                      {delta > 0 ? <ArrowUpRight className="h-3 w-3" aria-label={d.kpi.trendUp} /> : delta < 0 ? <ArrowDownRight className="h-3 w-3" aria-label={d.kpi.trendDown} /> : null}
                      {delta > 0 ? "+" : ""}{delta}%
                    </span>
                    <span className="truncate">{k.vs}</span>
                  </p>
                )
              ) : (
                <p className="mt-1.5 truncate text-[11px] text-slate-500">{k.hint}</p>
              )}
            </Link>
          );
        })}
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
          <div className="flex flex-col items-center gap-6 sm:flex-row xl:flex-col 2xl:flex-row">
            <Donut
              data={m.distribution.map((g) => ({ label: d.groups[g.key], value: g.n, color: g.color }))}
              centerValue={num(total, locale)}
              centerLabel={d.donutTotal}
            />
            <ul className="w-full flex-1 space-y-1">
              {m.distribution.map((g) => (
                <li key={g.key}>
                  <Link href={`${base}/invoices?status=${g.statuses.join(",")}`} className="group flex items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-white/[0.04]">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: g.color }} aria-hidden />
                    <span className="flex-1 text-[12.5px] text-slate-300 group-hover:text-paper">{d.groups[g.key]}</span>
                    <span className="text-[12.5px] font-medium tabular-nums text-paper">{g.n}</span>
                    <span className="w-12 text-right text-[11.5px] tabular-nums text-slate-500">{total ? ((g.n / total) * 100).toLocaleString(locale, { maximumFractionDigits: 1, minimumFractionDigits: 1 }) : 0}%</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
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
