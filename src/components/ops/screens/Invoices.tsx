"use client";

import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Download, Plus, AlertTriangle, FilterX } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { invoiceStatuses, type Invoice, type InvoiceStatus } from "@/features/ops/domain/types";
import { csvName, downloadCsv, toCsv } from "@/features/ops/lib/csv";
import { date, fmt, money, relTime } from "@/features/ops/lib/format";
import { opsBase } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Badge, EmptyState, PageHeader, Pagination, SearchInput, Select, SortHeader, invoiceStatusTone, sortBy, tableHeadClass, thClass, type SortDir } from "../ui";
import { InvoiceForm } from "../InvoiceForm";

type SortKey = "number" | "client" | "issueDate" | "amount" | "poNumber" | "status" | "incidents" | "updatedAt";

export function Invoices() {
  const { state, index, t, locale } = useOps();
  const { notify } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const base = opsBase(locale);
  const c = t.invoices.col;

  const [q, setQ] = useState(params.get("q") ?? "");
  const [status, setStatus] = useState(params.get("status") ?? "all");
  const [client, setClient] = useState(params.get("client") ?? "all");
  const [inc, setInc] = useState(params.get("inc") ?? "all");
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: "updatedAt", dir: "desc" });
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const pageSize = state.settings.preferences.pageSize;
  const compact = state.settings.preferences.density === "compact";

  // keep filters in the URL (shareable, back-button friendly)
  useEffect(() => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (status !== "all") sp.set("status", status);
    if (client !== "all") sp.set("client", client);
    if (inc !== "all") sp.set("inc", inc);
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    setPage(1);
  }, [q, status, client, inc, pathname, router]);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = state.invoices.filter((i) => {
      if (status !== "all" && i.status !== status) return false;
      if (client !== "all" && i.clientId !== client) return false;
      const open = index.openIncidents(i.id).length;
      if (inc === "with" && !open) return false;
      if (inc === "without" && open) return false;
      if (!needle) return true;
      return [i.number, i.poNumber, index.clients.get(i.clientId)?.name ?? ""].some((s) => s.toLowerCase().includes(needle));
    });
    const get: Record<SortKey, (i: Invoice) => string | number> = {
      number: (i) => i.number,
      client: (i) => index.clients.get(i.clientId)?.name ?? "",
      issueDate: (i) => i.issueDate,
      amount: (i) => i.amount,
      poNumber: (i) => i.poNumber,
      status: (i) => invoiceStatuses.indexOf(i.status),
      incidents: (i) => index.openIncidents(i.id).length,
      updatedAt: (i) => i.updatedAt,
    };
    return sortBy(filtered, get[sort.key], sort.dir);
  }, [state.invoices, index, q, status, client, inc, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const visible = rows.slice((page - 1) * pageSize, page * pageSize);
  const toggleSort = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }));
  const filtersActive = q || status !== "all" || client !== "all" || inc !== "all";

  function exportCsv() {
    const csv = toCsv(
      [c.number, c.client, c.date, c.amount, c.po, c.status, c.incidents, c.updated],
      rows.map((i) => [i.number, index.clients.get(i.clientId)?.name, i.issueDate, i.amount.toFixed(2).replace(".", locale === "es" ? "," : "."), i.poNumber, t.invoiceStatus[i.status], index.openIncidents(i.id).length, i.updatedAt.slice(0, 16).replace("T", " ")]),
    );
    downloadCsv(csvName(locale === "es" ? "facturas" : "invoices"), csv);
    notify(`${t.common.exportCsv} · ${rows.length === 1 ? t.common.result : fmt(t.common.results, { n: rows.length })}`, "info");
  }

  const sh = (key: SortKey, label: string, align?: "right") => <SortHeader label={label} active={sort.key === key} dir={sort.dir} onClick={() => toggleSort(key)} align={align} sortLabel={fmt(t.common.sortBy, { c: label })} />;
  const td = cn("px-4", compact ? "py-2" : "py-3.5");

  return (
    <>
      <PageHeader
        title={t.invoices.title}
        subtitle={t.invoices.subtitle}
        actions={
          <>
            <button onClick={exportCsv} className={buttonClass({ variant: "secondary", size: "sm" })}>
              <Download className="h-3.5 w-3.5" /> {t.common.exportCsv}
            </button>
            <button onClick={() => setCreating(true)} className={buttonClass({ size: "sm" })}>
              <Plus className="h-3.5 w-3.5" /> {t.invoices.newInvoice}
            </button>
          </>
        }
      />

      <div className="rounded-xl border border-white/[0.07] bg-night-850/80">
        <div className="flex flex-col gap-2 border-b border-white/[0.06] p-3 lg:flex-row lg:items-center">
          <SearchInput value={q} onChange={setQ} placeholder={t.invoices.searchPlaceholder} className="lg:w-80" />
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <Select label={t.invoices.filterStatus} value={status} onChange={setStatus} className="sm:w-48" options={[{ value: "all", label: `${t.invoices.filterStatus}: ${t.common.all}` }, ...invoiceStatuses.map((s) => ({ value: s, label: t.invoiceStatus[s] }))]} />
            <Select label={t.invoices.filterClient} value={client} onChange={setClient} className="sm:w-52" options={[{ value: "all", label: `${t.invoices.filterClient}: ${t.common.all}` }, ...state.clients.map((cl) => ({ value: cl.id, label: cl.name }))]} />
            <Select label={t.invoices.filterIncidents} value={inc} onChange={setInc} className="col-span-2 sm:w-52" options={[{ value: "all", label: `${t.invoices.filterIncidents}: ${t.common.allFem}` }, { value: "with", label: t.invoices.withIncidents }, { value: "without", label: t.invoices.withoutIncidents }]} />
          </div>
          <div className="flex items-center justify-between gap-3 lg:ml-auto">
            {filtersActive && (
              <button onClick={() => { setQ(""); setStatus("all"); setClient("all"); setInc("all"); }} className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-paper">
                <FilterX className="h-3.5 w-3.5" /> {t.common.clearFilters}
              </button>
            )}
            <span className="text-xs tabular-nums text-slate-500" aria-live="polite">{rows.length === 1 ? t.common.result : fmt(t.common.results, { n: rows.length })}</span>
          </div>
        </div>

        {rows.length === 0 ? (
          <EmptyState text={t.common.noResults} />
        ) : (
          <>
            {/* desktop / tablet table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-[13.5px]">
                <thead className={tableHeadClass}>
                  <tr>
                    {sh("number", c.number)}
                    {sh("client", c.client)}
                    {sh("issueDate", c.date)}
                    {sh("amount", c.amount, "right")}
                    {sh("poNumber", c.po)}
                    {sh("status", c.status)}
                    {sh("incidents", c.incidents)}
                    {sh("updatedAt", c.updated)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {visible.map((i) => {
                    const open = index.openIncidents(i.id).length;
                    const href = `${base}/invoices/${i.id}`;
                    return (
                      <tr key={i.id} onClick={() => router.push(href)} className="cursor-pointer transition-colors hover:bg-white/[0.025]">
                        <td className={td}>
                          <Link href={href} onClick={(e) => e.stopPropagation()} className="whitespace-nowrap font-mono text-[13px] font-medium text-paper hover:text-violet-300">{i.number}</Link>
                        </td>
                        <td className={cn(td, "max-w-[220px] truncate text-slate-200")}>{index.clients.get(i.clientId)?.name}</td>
                        <td className={cn(td, "whitespace-nowrap text-slate-400")}>{date(i.issueDate, locale)}</td>
                        <td className={cn(td, "whitespace-nowrap text-right tabular-nums text-slate-200")}>{money(i.amount, locale)}</td>
                        <td className={cn(td, "whitespace-nowrap font-mono text-[12.5px] text-slate-400")}>{i.poNumber}</td>
                        <td className={td}><Badge tone={invoiceStatusTone[i.status]}>{t.invoiceStatus[i.status]}</Badge></td>
                        <td className={td}>
                          {open ? (
                            <span className="inline-flex items-center gap-1.5 text-amber-300"><AlertTriangle className="h-3.5 w-3.5" />{open}</span>
                          ) : (
                            <span className="text-slate-600">—</span>
                          )}
                        </td>
                        <td className={cn(td, "whitespace-nowrap text-slate-400")}>{relTime(i.updatedAt, t.common)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {/* mobile cards */}
            <ul className="divide-y divide-white/[0.05] md:hidden">
              {visible.map((i) => {
                const open = index.openIncidents(i.id).length;
                return (
                  <li key={i.id}>
                    <Link href={`${base}/invoices/${i.id}`} className="block px-4 py-3.5 active:bg-white/[0.03]">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[13px] font-medium text-paper">{i.number}</span>
                        <span className="tabular-nums text-[13.5px] text-paper">{money(i.amount, locale)}</span>
                      </div>
                      <p className="mt-1 truncate text-[13px] text-slate-300">{index.clients.get(i.clientId)?.name}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <Badge tone={invoiceStatusTone[i.status as InvoiceStatus]}>{t.invoiceStatus[i.status]}</Badge>
                        {open > 0 && <span className="inline-flex items-center gap-1 text-amber-300"><AlertTriangle className="h-3 w-3" />{open}</span>}
                        <span className="ml-auto">{date(i.issueDate, locale)}</span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Pagination page={page} total={pages} onPage={setPage} labels={t.common} />
          </>
        )}
      </div>

      <InvoiceForm open={creating} onClose={() => setCreating(false)} onCreated={(inv) => router.push(`${base}/invoices/${inv.id}`)} />
    </>
  );
}
