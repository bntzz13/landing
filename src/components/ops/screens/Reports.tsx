"use client";

import { useMemo, useState } from "react";
import { Download, Table2, BarChart3 } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { incidentTypes } from "@/features/ops/domain/types";
import { csvName, downloadCsv, toCsv } from "@/features/ops/lib/csv";
import { daysBetween, fmt, lastMonths, monthKey, monthLabel, num } from "@/features/ops/lib/format";
import { cn } from "@/lib/cn";
import { Card, PageHeader } from "../ui";
import { DataTable, Legend, series } from "../charts";
import { Bars, TrendLine } from "../lazyCharts";

const ranges = [3, 6, 12] as const;

export function Reports() {
  const { state, index, t, locale } = useOps();
  const { notify } = useToast();
  const r = t.reports;
  const [months, setMonths] = useState<(typeof ranges)[number]>(6);
  const [tables, setTables] = useState(false);

  const data = useMemo(() => {
    const keys = lastMonths(months);
    const from = keys[0];
    const inRange = (iso: string) => monthKey(iso) >= from;
    const incidents = state.incidents.filter((i) => inRange(i.createdAt));
    const byType = incidentTypes.map((ty) => ({ name: t.incidentType[ty], count: incidents.filter((i) => i.type === ty).length })).filter((x) => x.count > 0).sort((a, b) => b.count - a.count);
    const resolved = state.incidents.filter((i) => i.resolvedAt && inRange(i.resolvedAt));
    const resolution = incidentTypes
      .map((ty) => {
        const xs = resolved.filter((i) => i.type === ty);
        return { name: t.incidentType[ty], days: xs.length ? Math.round((xs.reduce((s, i) => s + daysBetween(i.createdAt, i.resolvedAt!), 0) / xs.length) * 10) / 10 : 0, n: xs.length };
      })
      .filter((x) => x.n > 0)
      .sort((a, b) => b.days - a.days);
    const avgResolution = resolved.length ? resolved.reduce((s, i) => s + daysBetween(i.createdAt, i.resolvedAt!), 0) / resolved.length : 0;

    const statusEvents = state.history.filter((h) => h.kind === "status" && inRange(h.at));
    const acceptedMonthly = keys.map((k) => ({
      month: monthLabel(k, locale),
      accepted: statusEvents.filter((h) => h.kind === "status" && h.to === "accepted" && monthKey(h.at) === k).length,
      submitted: statusEvents.filter((h) => h.kind === "status" && h.to === "submitted" && monthKey(h.at) === k).length,
    }));
    const totalAccepted = acceptedMonthly.reduce((s, x) => s + x.accepted, 0);
    const totalSubmitted = acceptedMonthly.reduce((s, x) => s + x.submitted, 0);

    const openStatuses = new Set(["received", "inReview", "docsPending", "issueDetected", "rejected"]);
    const incompleteInvoices = state.invoices.filter((i) => openStatuses.has(i.status) && (index.docsByInvoice.get(i.id) ?? []).some((d) => d.status !== "validated"));
    const incomplete = state.clients
      .map((c) => {
        const invs = incompleteInvoices.filter((i) => i.clientId === c.id);
        const docs = invs.flatMap((i) => index.docsByInvoice.get(i.id) ?? []);
        return { name: c.name, missing: docs.filter((d) => d.status === "missing").length, pending: docs.filter((d) => d.status === "pending").length, files: invs.length };
      })
      .filter((x) => x.files > 0)
      .sort((a, b) => b.missing + b.pending - (a.missing + a.pending));

    const activity = keys.map((k) => {
      const ev = state.history.filter((h) => monthKey(h.at) === k);
      return {
        month: monthLabel(k, locale),
        status: ev.filter((h) => h.kind === "status" || h.kind === "created").length,
        incident: ev.filter((h) => h.kind === "incident" || h.kind === "incidentResolved").length,
        document: ev.filter((h) => h.kind === "document").length,
        contact: ev.filter((h) => h.kind === "contact").length,
      };
    });
    return { byType, resolution, avgResolution, resolvedCount: resolved.length, acceptedMonthly, totalAccepted, totalSubmitted, incomplete, incompleteFiles: incompleteInvoices.length, activity };
  }, [state, index, months, t, locale]);

  function exportCsv() {
    const rows: (string | number)[][] = [];
    data.byType.forEach((x) => rows.push([r.byType, x.name, x.count]));
    data.resolution.forEach((x) => rows.push([r.resolution, x.name, x.days]));
    data.acceptedMonthly.forEach((x) => rows.push([r.acceptedMonthly, x.month, x.accepted]));
    data.incomplete.forEach((x) => rows.push([r.incomplete, x.name, x.missing + x.pending]));
    data.activity.forEach((x) => rows.push([r.activity, x.month, x.status + x.incident + x.document + x.contact]));
    downloadCsv(csvName(`${locale === "es" ? "informe" : "report"}-${months}m`), toCsv([r.title, t.common.description, r.count], rows));
    notify(r.exportReport, "info");
  }

  const kpis = [
    { label: r.avgResolution, value: `${num(data.avgResolution, locale, 1)} ${r.days}` },
    { label: r.resolvedCount, value: num(data.resolvedCount, locale) },
    { label: r.acceptanceRate, value: data.totalSubmitted ? `${num((data.totalAccepted / data.totalSubmitted) * 100, locale)} %` : "—" },
    { label: r.incompleteFiles, value: num(data.incompleteFiles, locale) },
  ];
  const activityKeys = [
    { key: "status", label: r.activityKinds.status, color: series.violet },
    { key: "incident", label: r.activityKinds.incident, color: series.amber },
    { key: "document", label: r.activityKinds.document, color: series.blue },
    { key: "contact", label: r.activityKinds.contact, color: series.teal },
  ];
  const empty = <p className="py-16 text-center text-sm text-slate-500">{r.noData}</p>;

  return (
    <>
      <PageHeader
        title={r.title}
        subtitle={r.subtitle}
        actions={
          <>
            <div className="flex rounded-lg border border-white/10 p-0.5" role="group" aria-label={r.range}>
              {ranges.map((m) => (
                <button key={m} onClick={() => setMonths(m)} aria-pressed={months === m} className={cn("rounded-md px-3 py-1 text-[13px]", months === m ? "bg-white/10 text-paper" : "text-slate-400 hover:text-paper")}>
                  {fmt(r.months, { n: m })}
                </button>
              ))}
            </div>
            <button onClick={() => setTables((v) => !v)} className={buttonClass({ variant: "ghost", size: "sm" })}>
              {tables ? <BarChart3 className="h-3.5 w-3.5" /> : <Table2 className="h-3.5 w-3.5" />} {tables ? t.dashboard.chartView : t.dashboard.tableView}
            </button>
            <button onClick={exportCsv} className={buttonClass({ variant: "secondary", size: "sm" })}><Download className="h-3.5 w-3.5" /> {r.exportReport}</button>
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-white/[0.07] bg-night-850/80 p-4">
            <p className="text-[12.5px] text-slate-400">{k.label}</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-paper">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card title={r.byType} desc={r.byTypeDesc}>
          {!data.byType.length ? empty : tables ? <DataTable columns={[t.common.type, r.count]} rows={data.byType.map((x) => [x.name, x.count])} /> : (
            <Bars data={data.byType} xKey="name" layout="horizontal" height={Math.max(160, data.byType.length * 34)} bars={[{ key: "count", label: r.count, color: series.violet }]} />
          )}
        </Card>
        <Card title={r.resolution} desc={r.resolutionDesc}>
          {!data.resolution.length ? empty : tables ? <DataTable columns={[t.common.type, r.days]} rows={data.resolution.map((x) => [x.name, num(x.days, locale, 1)])} /> : (
            <Bars data={data.resolution} xKey="name" layout="horizontal" height={Math.max(160, data.resolution.length * 34)} bars={[{ key: "days", label: r.avgResolution, color: series.teal }]} unit={r.days} format={(v) => num(v, locale, 1)} />
          )}
        </Card>
        <Card title={r.acceptedMonthly} desc={r.acceptedMonthlyDesc}>
          {tables ? <DataTable columns={[t.dashboard.month, t.invoiceStatus.submitted, t.invoiceStatus.accepted]} rows={data.acceptedMonthly.map((x) => [x.month, x.submitted, x.accepted])} /> : (
            <>
              <Legend items={[{ label: t.invoiceStatus.submitted, color: series.violet }, { label: t.invoiceStatus.accepted, color: series.teal }]} />
              <div className="mt-3"><TrendLine data={data.acceptedMonthly} xKey="month" lines={[{ key: "submitted", label: t.invoiceStatus.submitted, color: series.violet }, { key: "accepted", label: t.invoiceStatus.accepted, color: series.teal }]} /></div>
            </>
          )}
        </Card>
        <Card title={r.incomplete} desc={r.incompleteDesc}>
          {!data.incomplete.length ? empty : tables ? <DataTable columns={[t.common.client, t.docStatus.missing, t.docStatus.pending]} rows={data.incomplete.map((x) => [x.name, x.missing, x.pending])} /> : (
            <>
              <Legend items={[{ label: t.docStatus.missing, color: series.rose }, { label: t.docStatus.pending, color: series.amber }]} />
              <div className="mt-3"><Bars data={data.incomplete} xKey="name" layout="horizontal" stacked height={Math.max(160, data.incomplete.length * 36)} bars={[{ key: "missing", label: t.docStatus.missing, color: series.rose }, { key: "pending", label: t.docStatus.pending, color: series.amber }]} /></div>
            </>
          )}
        </Card>
        <Card title={r.activity} desc={r.activityDesc} className="xl:col-span-2">
          {tables ? <DataTable columns={[t.dashboard.month, ...activityKeys.map((a) => a.label)]} rows={data.activity.map((x) => [x.month, x.status, x.incident, x.document, x.contact])} /> : (
            <>
              <Legend items={activityKeys} />
              <div className="mt-3"><Bars data={data.activity} xKey="month" stacked height={260} bars={activityKeys} /></div>
            </>
          )}
        </Card>
      </div>
    </>
  );
}
