"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Download, Eye, Check, LayoutList, FolderTree } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { docStatuses, docTypes, type DocumentRec } from "@/features/ops/domain/types";
import { csvName, downloadCsv, toCsv } from "@/features/ops/lib/csv";
import { date, fmt } from "@/features/ops/lib/format";
import { opsBase } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Badge, EmptyState, PageHeader, Pagination, SearchInput, Select, SortHeader, docStatusTone, invoiceStatusTone, sortBy, tableHeadClass, thClass, type SortDir } from "../ui";
import { DocumentPreview } from "../DocumentPreview";

type SortKey = "fileName" | "type" | "invoice" | "client" | "status" | "updatedAt";

export function Documents() {
  const { state, index, t, locale, updateDocument } = useOps();
  const { notify } = useToast();
  const params = useSearchParams();
  const base = opsBase(locale);
  const c = t.documents.col;
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState(params.get("status") ?? "all");
  const [grouped, setGrouped] = useState(false);
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: "updatedAt", dir: "desc" });
  const [page, setPage] = useState(1);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const pageSize = state.settings.preferences.pageSize;
  const compact = state.settings.preferences.density === "compact";

  const counts = useMemo(() => Object.fromEntries(docStatuses.map((s) => [s, state.documents.filter((d) => d.status === s).length])) as Record<string, number>, [state.documents]);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = state.documents.filter((d) => {
      if (type !== "all" && d.type !== type) return false;
      if (status === "open" ? d.status === "validated" : status !== "all" && d.status !== status) return false;
      if (!needle) return true;
      const inv = index.invoices.get(d.invoiceId);
      return [d.fileName, inv?.number ?? "", inv ? index.clients.get(inv.clientId)?.name ?? "" : ""].some((s) => s.toLowerCase().includes(needle));
    });
    const get: Record<SortKey, (d: DocumentRec) => string | number> = {
      fileName: (d) => d.fileName,
      type: (d) => t.docType[d.type],
      invoice: (d) => index.invoices.get(d.invoiceId)?.number ?? "",
      client: (d) => index.clients.get(index.invoices.get(d.invoiceId)?.clientId ?? "")?.name ?? "",
      status: (d) => docStatuses.indexOf(d.status),
      updatedAt: (d) => d.updatedAt,
    };
    return sortBy(filtered, get[sort.key], sort.dir);
  }, [state.documents, index, q, type, status, sort, t]);

  const groups = useMemo(() => {
    const m = new Map<string, DocumentRec[]>();
    rows.forEach((d) => m.set(d.invoiceId, [...(m.get(d.invoiceId) ?? []), d]));
    return [...m.entries()].sort((a, b) => (index.invoices.get(b[0])?.number ?? "").localeCompare(index.invoices.get(a[0])?.number ?? ""));
  }, [rows, index]);

  const total = grouped ? groups.length : rows.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const p = Math.min(page, pages);
  const toggleSort = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key && s.dir === "desc" ? "asc" : "desc" }));
  const sh = (key: SortKey, label: string) => <SortHeader label={label} active={sort.key === key} dir={sort.dir} onClick={() => toggleSort(key)} sortLabel={fmt(t.common.sortBy, { c: label })} />;
  const td = cn("px-4", compact ? "py-2" : "py-3");
  const preview = previewId ? state.documents.find((d) => d.id === previewId) ?? null : null;

  function validate(d: DocumentRec) {
    updateDocument(d.id, { status: "validated" });
    notify(t.documents.updated);
  }
  function exportCsv() {
    const csv = toCsv([c.file, c.type, c.invoice, c.client, c.status, c.updated], rows.map((d) => {
      const inv = index.invoices.get(d.invoiceId);
      return [d.fileName, t.docType[d.type], inv?.number, inv ? index.clients.get(inv.clientId)?.name : "", t.docStatus[d.status], d.updatedAt.slice(0, 10)];
    }));
    downloadCsv(csvName(locale === "es" ? "documentacion" : "documents"), csv);
    notify(`${t.common.exportCsv} · ${fmt(t.common.results, { n: rows.length })}`, "info");
  }

  const summary = [
    { s: "missing", label: t.documents.summaryMissing },
    { s: "pending", label: t.documents.summaryPending },
    { s: "validated", label: t.documents.summaryValidated },
  ] as const;

  return (
    <>
      <PageHeader title={t.documents.title} subtitle={t.documents.subtitle} actions={<button onClick={exportCsv} className={buttonClass({ variant: "secondary", size: "sm" })}><Download className="h-3.5 w-3.5" /> {t.common.exportCsv}</button>} />

      <div className="mb-4 grid grid-cols-3 gap-3">
        {summary.map((x) => (
          <button key={x.s} onClick={() => { setStatus(status === x.s ? "all" : x.s); setPage(1); }} aria-pressed={status === x.s} className={cn("rounded-xl border p-4 text-left transition-colors", status === x.s ? "border-violet-500/50 bg-violet-500/10" : "border-white/[0.07] bg-night-850/80 hover:border-white/15")}>
            <Badge tone={docStatusTone[x.s]}>{x.label}</Badge>
            <p className="mt-3 font-display text-2xl font-bold tabular-nums text-paper">{counts[x.s]}</p>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-white/[0.07] bg-night-850/80">
        <div className="flex flex-col gap-2 border-b border-white/[0.06] p-3 lg:flex-row lg:items-center">
          <SearchInput value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder={t.documents.searchPlaceholder} className="lg:w-80" />
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <Select label={t.documents.filterType} value={type} onChange={(v) => { setType(v); setPage(1); }} className="sm:w-48" options={[{ value: "all", label: `${t.documents.filterType}: ${t.common.all}` }, ...docTypes.map((d) => ({ value: d, label: t.docTypePlural[d] }))]} />
            <Select label={t.documents.filterStatus} value={status} onChange={(v) => { setStatus(v); setPage(1); }} className="sm:w-52" options={[{ value: "all", label: `${t.documents.filterStatus}: ${t.common.all}` }, { value: "open", label: `${t.docStatus.missing} + ${t.docStatus.pending}` }, ...docStatuses.map((s) => ({ value: s, label: t.docStatus[s] }))]} />
          </div>
          <div className="flex items-center gap-3 lg:ml-auto">
            <div className="flex rounded-lg border border-white/10 p-0.5" role="group" aria-label={t.documents.groupByFile}>
              <button onClick={() => { setGrouped(false); setPage(1); }} aria-pressed={!grouped} title={t.documents.col.file} className={cn("rounded-md p-1.5", !grouped ? "bg-white/10 text-paper" : "text-slate-400")}><LayoutList className="h-4 w-4" /></button>
              <button onClick={() => { setGrouped(true); setPage(1); }} aria-pressed={grouped} title={t.documents.groupByFile} className={cn("rounded-md p-1.5", grouped ? "bg-white/10 text-paper" : "text-slate-400")}><FolderTree className="h-4 w-4" /></button>
            </div>
            <span className="text-xs tabular-nums text-slate-500">{fmt(t.common.results, { n: rows.length })}</span>
          </div>
        </div>

        {rows.length === 0 ? (
          <EmptyState text={t.common.noResults} />
        ) : grouped ? (
          <ul className="divide-y divide-white/[0.05]">
            {groups.slice((p - 1) * pageSize, p * pageSize).map(([invoiceId, docs]) => {
              const inv = index.invoices.get(invoiceId)!;
              const all = index.docsByInvoice.get(invoiceId) ?? [];
              const ok = all.filter((d) => d.status === "validated").length;
              return (
                <li key={invoiceId} className="px-4 py-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <Link href={`${base}/invoices/${invoiceId}`} className="font-mono text-[13px] font-medium text-paper hover:text-violet-300">{inv.number}</Link>
                    <span className="text-[13px] text-slate-400">{index.clients.get(inv.clientId)?.name}</span>
                    <Badge tone={invoiceStatusTone[inv.status]}>{t.invoiceStatus[inv.status]}</Badge>
                    <div className="ml-auto flex items-center gap-2 text-xs text-slate-500">
                      {t.documents.completeness}
                      <span className="h-1.5 w-24 overflow-hidden rounded-full bg-white/[0.06]"><span className="block h-full rounded-full bg-teal-500" style={{ width: `${(ok / all.length) * 100}%` }} /></span>
                      <span className="tabular-nums">{ok}/{all.length}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {docs.map((d) => (
                      <button key={d.id} onClick={() => setPreviewId(d.id)} className="group flex items-center gap-2 rounded-lg border border-white/[0.08] bg-night-900/60 px-3 py-2 text-left hover:border-white/20">
                        <span className={cn("h-1.5 w-1.5 rounded-full", d.status === "validated" ? "bg-teal-400" : d.status === "pending" ? "bg-amber-400" : "bg-rose-400")} aria-hidden />
                        <span className="text-[12.5px] text-slate-200">{t.docType[d.type]}</span>
                        <span className="sr-only">· {t.docStatus[d.status]}</span>
                        <Eye className="h-3.5 w-3.5 text-slate-500 group-hover:text-slate-300" />
                      </button>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-[13.5px]">
              <thead className={tableHeadClass}>
                <tr>
                  {sh("fileName", c.file)}
                  {sh("type", c.type)}
                  {sh("invoice", c.invoice)}
                  {sh("client", c.client)}
                  {sh("status", c.status)}
                  {sh("updatedAt", c.updated)}
                  <th className={cn(thClass, "text-right")}><span className="sr-only">{t.common.actions}</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {rows.slice((p - 1) * pageSize, p * pageSize).map((d) => {
                  const inv = index.invoices.get(d.invoiceId);
                  return (
                    <tr key={d.id} className="hover:bg-white/[0.02]">
                      <td className={td}><button onClick={() => setPreviewId(d.id)} className="font-mono text-[12.5px] text-paper hover:text-violet-300">{d.fileName}</button></td>
                      <td className={cn(td, "whitespace-nowrap text-slate-300")}>{t.docType[d.type]}</td>
                      <td className={td}><Link href={`${base}/invoices/${d.invoiceId}`} className="font-mono text-[12.5px] text-slate-300 hover:text-violet-300">{inv?.number}</Link></td>
                      <td className={cn(td, "max-w-[200px] truncate text-slate-400")}>{inv ? index.clients.get(inv.clientId)?.name : ""}</td>
                      <td className={td}><Badge tone={docStatusTone[d.status]}>{t.docStatus[d.status]}</Badge></td>
                      <td className={cn(td, "whitespace-nowrap text-slate-400")}>{date(d.updatedAt, locale)}</td>
                      <td className={cn(td, "whitespace-nowrap text-right")}>
                        <button onClick={() => setPreviewId(d.id)} className="rounded-md p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-paper" aria-label={`${t.documents.preview} ${d.fileName}`}><Eye className="h-4 w-4" /></button>
                        {d.status === "pending" && (
                          <button onClick={() => validate(d)} className="ml-1 rounded-md p-1.5 text-teal-400 hover:bg-teal-500/10" aria-label={`${t.documents.markValidated} ${d.fileName}`} title={t.documents.markValidated}><Check className="h-4 w-4" /></button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <Pagination page={p} total={pages} onPage={setPage} labels={t.common} count={total} pageSize={pageSize} />
      </div>
      <DocumentPreview doc={preview} onClose={() => setPreviewId(null)} />
    </>
  );
}
