"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Download, Plus, FilterX } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { incidentStatuses, incidentTypes, priorities, type Incident } from "@/features/ops/domain/types";
import { csvName, downloadCsv, toCsv } from "@/features/ops/lib/csv";
import { date, daysFromToday, fmt, relDay, tx } from "@/features/ops/lib/format";
import { opsBase } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Avatar, Badge, EmptyState, PageHeader, Pagination, PriorityLabel, SearchInput, Select, SortHeader, incidentStatusTone, sortBy, tableHeadClass, type SortDir } from "../ui";
import { IncidentForm } from "../IncidentForm";

type SortKey = "code" | "type" | "invoice" | "priority" | "owner" | "createdAt" | "status" | "next";

export function Incidents() {
  const { state, index, t, locale } = useOps();
  const { notify } = useToast();
  const base = opsBase(locale);
  const c = t.incidents.col;
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("active");
  const [priority, setPriority] = useState("all");
  const [owner, setOwner] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: "priority", dir: "desc" });
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<{ open: boolean; incident?: Incident }>({ open: false });
  // Deep link from the alerts menu: ?open=<incidentId> opens that incident.
  const openId = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("open");
  useEffect(() => {
    if (!openId) return;
    const inc = state.incidents.find((i) => i.id === openId);
    if (inc) setForm({ open: true, incident: inc });
    window.history.replaceState(null, "", window.location.pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openId]);
  const pageSize = state.settings.preferences.pageSize;
  const compact = state.settings.preferences.density === "compact";

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = state.incidents.filter((i) => {
      if (status === "active" ? i.status === "resolved" : status !== "all" && i.status !== status) return false;
      if (priority !== "all" && i.priority !== priority) return false;
      if (owner !== "all" && i.ownerId !== owner) return false;
      if (type !== "all" && i.type !== type) return false;
      if (!needle) return true;
      return [i.code, index.invoices.get(i.invoiceId)?.number ?? "", tx(i.description, locale), t.incidentType[i.type]].some((s) => s.toLowerCase().includes(needle));
    });
    const get: Record<SortKey, (i: Incident) => string | number> = {
      code: (i) => i.code,
      type: (i) => t.incidentType[i.type],
      invoice: (i) => index.invoices.get(i.invoiceId)?.number ?? "",
      priority: (i) => priorities.indexOf(i.priority) * 1e13 - new Date(i.createdAt).getTime() / 1e3,
      owner: (i) => index.users.get(i.ownerId)?.name ?? "",
      createdAt: (i) => i.createdAt,
      status: (i) => incidentStatuses.indexOf(i.status),
      next: (i) => i.nextActionDate ?? "9999",
    };
    return sortBy(filtered, get[sort.key], sort.dir);
  }, [state.incidents, index, q, status, priority, owner, type, sort, t, locale]);

  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const p = Math.min(page, pages);
  const toggleSort = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }));
  const sh = (key: SortKey, label: string) => <SortHeader label={label} active={sort.key === key} dir={sort.dir} onClick={() => toggleSort(key)} sortLabel={fmt(t.common.sortBy, { c: label })} />;
  const td = cn("px-4", compact ? "py-2" : "py-3");
  const reset = () => { setQ(""); setStatus("active"); setPriority("all"); setOwner("all"); setType("all"); setPage(1); };
  const filtersActive = q || status !== "active" || priority !== "all" || owner !== "all" || type !== "all";
  const wrap = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setPage(1); };

  function exportCsv() {
    const csv = toCsv([c.code, c.type, c.invoice, t.common.description, c.priority, c.owner, c.created, c.status, c.next, t.incidents.form.nextActionDate], rows.map((i) => [
      i.code, t.incidentType[i.type], index.invoices.get(i.invoiceId)?.number, tx(i.description, locale), t.priority[i.priority], index.users.get(i.ownerId)?.name, i.createdAt.slice(0, 10), t.incidentStatus[i.status], tx(i.nextAction, locale), i.nextActionDate ?? "",
    ]));
    downloadCsv(csvName(locale === "es" ? "incidencias" : "issues"), csv);
    notify(`${t.common.exportCsv} · ${fmt(t.common.results, { n: rows.length })}`, "info");
  }

  return (
    <>
      <PageHeader
        title={t.incidents.title}
        subtitle={t.incidents.subtitle}
        actions={
          <>
            <button onClick={exportCsv} className={buttonClass({ variant: "secondary", size: "sm" })}><Download className="h-3.5 w-3.5" /> {t.common.exportCsv}</button>
            <button onClick={() => setForm({ open: true })} className={buttonClass({ size: "sm" })}><Plus className="h-3.5 w-3.5" /> {t.incidents.newIncident}</button>
          </>
        }
      />

      <div className="rounded-xl border border-white/[0.07] bg-night-850/80">
        <div className="flex flex-col gap-2 border-b border-white/[0.06] p-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <SearchInput value={q} onChange={wrap(setQ)} placeholder={t.incidents.searchPlaceholder} className="sm:w-80" />
            <div className="flex items-center justify-between gap-3 sm:ml-auto">
              {filtersActive && <button onClick={reset} className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-paper"><FilterX className="h-3.5 w-3.5" />{t.common.clearFilters}</button>}
              <span className="text-xs tabular-nums text-slate-500">{fmt(t.common.results, { n: rows.length })}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <Select label={t.incidents.filterStatus} value={status} onChange={wrap(setStatus)} className="sm:w-44" options={[{ value: "active", label: t.incidents.onlyOpen }, { value: "all", label: `${t.incidents.filterStatus}: ${t.common.allFem}` }, ...incidentStatuses.map((s) => ({ value: s, label: t.incidentStatus[s] }))]} />
            <Select label={t.incidents.filterPriority} value={priority} onChange={wrap(setPriority)} className="sm:w-44" options={[{ value: "all", label: `${t.incidents.filterPriority}: ${t.common.allFem}` }, ...priorities.map((s) => ({ value: s, label: t.priority[s] }))]} />
            <Select label={t.common.type} value={type} onChange={wrap(setType)} className="sm:w-48" options={[{ value: "all", label: `${t.common.type}: ${t.common.all}` }, ...incidentTypes.map((s) => ({ value: s, label: t.incidentType[s] }))]} />
            <Select label={t.incidents.filterOwner} value={owner} onChange={wrap(setOwner)} className="sm:w-48" options={[{ value: "all", label: `${t.incidents.filterOwner}: ${t.common.all}` }, ...state.users.map((u) => ({ value: u.id, label: u.name }))]} />
          </div>
        </div>

        {rows.length === 0 ? (
          <EmptyState text={t.common.noResults} />
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-[13.5px]">
                <thead className={tableHeadClass}>
                  <tr>
                    {sh("code", c.code)}
                    {sh("type", c.type)}
                    {sh("invoice", c.invoice)}
                    {sh("priority", c.priority)}
                    {sh("owner", c.owner)}
                    {sh("createdAt", c.created)}
                    {sh("status", c.status)}
                    {sh("next", c.next)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {rows.slice((p - 1) * pageSize, p * pageSize).map((i) => {
                    const owner = index.users.get(i.ownerId);
                    const late = i.status !== "resolved" && i.nextActionDate && daysFromToday(i.nextActionDate) < 0;
                    return (
                      <tr key={i.id} onClick={() => setForm({ open: true, incident: i })} className="cursor-pointer hover:bg-white/[0.025]">
                        <td className={td}><button className="font-mono text-[12.5px] font-medium text-paper hover:text-violet-300" onClick={(e) => { e.stopPropagation(); setForm({ open: true, incident: i }); }}>{i.code}</button></td>
                        <td className={cn(td, "whitespace-nowrap text-slate-200")}>{t.incidentType[i.type]}</td>
                        <td className={td}><Link href={`${base}/invoices/${i.invoiceId}`} onClick={(e) => e.stopPropagation()} className="font-mono text-[12.5px] text-slate-300 hover:text-violet-300">{index.invoices.get(i.invoiceId)?.number}</Link></td>
                        <td className={td}><PriorityLabel p={i.priority} label={t.priority[i.priority]} /></td>
                        <td className={td}><span className="inline-flex items-center gap-2 whitespace-nowrap text-slate-300">{owner && <Avatar name={owner.name} />}{owner?.name}</span></td>
                        <td className={cn(td, "whitespace-nowrap text-slate-400")}>{date(i.createdAt, locale)}</td>
                        <td className={td}><Badge tone={incidentStatusTone[i.status]}>{t.incidentStatus[i.status]}</Badge></td>
                        <td className={cn(td, "max-w-[240px]")}>
                          {i.status === "resolved" ? <span className="text-slate-600">—</span> : (
                            <>
                              <p className="truncate text-slate-300" title={tx(i.nextAction, locale)}>{tx(i.nextAction, locale)}</p>
                              {i.nextActionDate && <p className={cn("text-xs", late ? "text-rose-300" : "text-slate-500")}>{relDay(i.nextActionDate, t.common)}</p>}
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <ul className="divide-y divide-white/[0.05] lg:hidden">
              {rows.slice((p - 1) * pageSize, p * pageSize).map((i) => (
                <li key={i.id}>
                  <button onClick={() => setForm({ open: true, incident: i })} className="block w-full px-4 py-3.5 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[12.5px] text-slate-400">{i.code} · {index.invoices.get(i.invoiceId)?.number}</span>
                      <PriorityLabel p={i.priority} label={t.priority[i.priority]} />
                    </div>
                    <p className="mt-1 text-[14px] font-medium text-paper">{t.incidentType[i.type]}</p>
                    <p className="mt-0.5 line-clamp-2 text-[13px] text-slate-400">{tx(i.description, locale)}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <Badge tone={incidentStatusTone[i.status]}>{t.incidentStatus[i.status]}</Badge>
                      <span className="ml-auto">{index.users.get(i.ownerId)?.name}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
            <Pagination page={p} total={pages} onPage={setPage} labels={t.common} count={rows.length} pageSize={pageSize} />
          </>
        )}
      </div>
      <IncidentForm open={form.open} onClose={() => setForm({ open: false })} incident={form.incident} />
    </>
  );
}
