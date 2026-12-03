"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MessageSquarePlus, Check, X, Download, CalendarClock } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { csvName, downloadCsv, toCsv } from "@/features/ops/lib/csv";
import { date, daysFromToday, fmt, money, relDay, tx } from "@/features/ops/lib/format";
import { opsBase } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { EmptyState, PageHeader, SearchInput } from "../ui";
import { ContactForm } from "../ContactForm";

type Bucket = "all" | "overdue" | "today" | "upcoming";

export function FollowUp() {
  const { state, index, t, locale, changeInvoiceStatus, updateFollowUp } = useOps();
  const { notify } = useToast();
  const base = opsBase(locale);
  const f = t.followUp;
  const [bucket, setBucket] = useState<Bucket>("all");
  const [q, setQ] = useState("");
  const [contactFor, setContactFor] = useState<string | null>(null);

  const items = useMemo(() => {
    const submittedAt = new Map<string, string>();
    [...state.history].reverse().forEach((h) => h.kind === "status" && h.to === "submitted" && submittedAt.set(h.invoiceId, h.at));
    return state.invoices
      .filter((i) => i.status === "submitted")
      .map((inv) => {
        const fu = index.followUps.get(inv.id);
        const next = fu?.nextFollowUp ?? inv.dueDate;
        const n = daysFromToday(next);
        return { inv, fu, next, n, bucket: (n < 0 ? "overdue" : n === 0 ? "today" : "upcoming") as Bucket, submitted: submittedAt.get(inv.id) };
      })
      .sort((a, b) => a.next.localeCompare(b.next));
  }, [state.invoices, state.history, index]);

  const counts = { all: items.length, overdue: items.filter((x) => x.bucket === "overdue").length, today: items.filter((x) => x.bucket === "today").length, upcoming: items.filter((x) => x.bucket === "upcoming").length };
  const needle = q.trim().toLowerCase();
  const visible = items.filter((x) => (bucket === "all" || x.bucket === bucket) && (!needle || [x.inv.number, index.clients.get(x.inv.clientId)?.name ?? ""].some((s) => s.toLowerCase().includes(needle))));
  const pendingTotal = items.reduce((s, x) => s + x.inv.amount, 0);

  function exportCsv() {
    const csv = toCsv([f.col.invoice, f.col.client, f.col.amount, f.col.submitted, f.col.lastContact, f.col.next, f.col.observations, f.col.pending], visible.map((x) => [
      x.inv.number, index.clients.get(x.inv.clientId)?.name, x.inv.amount.toFixed(2), x.submitted?.slice(0, 10) ?? "", x.fu?.lastContact?.slice(0, 10) ?? "", x.next, tx(x.fu?.observations, locale), tx(x.fu?.pendingAction, locale),
    ]));
    downloadCsv(csvName(locale === "es" ? "seguimiento" : "follow-up"), csv);
    notify(`${t.common.exportCsv} · ${fmt(t.common.results, { n: visible.length })}`, "info");
  }

  const tabs: { k: Bucket; label: string; tone: string }[] = [
    { k: "all", label: t.common.allFem, tone: "" },
    { k: "overdue", label: f.overdue, tone: "text-rose-300" },
    { k: "today", label: f.today, tone: "text-amber-300" },
    { k: "upcoming", label: f.upcoming, tone: "text-teal-300" },
  ];

  return (
    <>
      <PageHeader title={f.title} subtitle={f.subtitle} actions={<button onClick={exportCsv} className={buttonClass({ variant: "secondary", size: "sm" })}><Download className="h-3.5 w-3.5" /> {t.common.exportCsv}</button>} />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1 overflow-x-auto rounded-lg border border-white/[0.07] bg-night-850/80 p-1" role="tablist">
          {tabs.map((x) => (
            <button key={x.k} role="tab" aria-selected={bucket === x.k} onClick={() => setBucket(x.k)} className={cn("flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] transition-colors", bucket === x.k ? "bg-white/[0.08] text-paper" : "text-slate-400 hover:text-paper")}>
              {x.label}
              <span className={cn("rounded-full bg-white/[0.06] px-1.5 text-[11px] tabular-nums", x.tone)}>{counts[x.k]}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[11px] text-slate-500">{f.pendingTotal}</p>
            <p className="font-display text-lg font-bold tabular-nums text-paper">{money(pendingTotal, locale)}</p>
          </div>
        </div>
      </div>

      <SearchInput value={q} onChange={setQ} placeholder={t.invoices.searchPlaceholder} className="mb-4 sm:w-80" />

      {visible.length === 0 ? (
        <div className="rounded-xl border border-white/[0.07] bg-night-850/80"><EmptyState text={items.length ? t.common.noResults : f.empty} /></div>
      ) : (
        <ul className="space-y-3">
          {visible.map(({ inv, fu, next, n, submitted }) => (
            <li key={inv.id} className={cn("rounded-xl border bg-night-850/80 p-4 sm:p-5", n < 0 ? "border-rose-400/25" : n === 0 ? "border-amber-400/25" : "border-white/[0.07]")}>
              <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-3">
                  <Link href={`${base}/invoices/${inv.id}`} className="font-mono text-[14px] font-semibold text-paper hover:text-violet-300">{inv.number}</Link>
                  <p className="mt-0.5 text-[13px] text-slate-300">{index.clients.get(inv.clientId)?.name}</p>
                  <p className="mt-1 text-[13px] tabular-nums text-slate-400">{money(inv.amount, locale)}</p>
                </div>
                <dl className="grid grid-cols-3 gap-3 text-[12.5px] lg:col-span-4">
                  <div><dt className="text-slate-500">{f.col.submitted}</dt><dd className="mt-0.5 text-slate-200">{submitted ? date(submitted, locale, { day: "2-digit", month: "short" }) : "—"}</dd></div>
                  <div><dt className="text-slate-500">{f.col.lastContact}</dt><dd className="mt-0.5 text-slate-200">{fu?.lastContact ? date(fu.lastContact, locale, { day: "2-digit", month: "short" }) : <span className="text-slate-500">{f.noContact}</span>}</dd></div>
                  <div>
                    <dt className="text-slate-500">{f.col.next}</dt>
                    <dd className="mt-0.5">
                      <label className="relative flex min-w-0 items-center">
                        <span className="sr-only">{f.reschedule}</span>
                        <input type="date" value={next} onChange={(e) => { if (e.target.value) { updateFollowUp(inv.id, { nextFollowUp: e.target.value }); notify(t.common.saved); } }} disabled={!fu} className={cn("w-full min-w-0 max-w-[8.5rem] rounded-md border border-transparent bg-transparent px-1 py-0.5 text-[12.5px] hover:border-white/10 focus:border-violet-500 focus:outline-none", n < 0 ? "text-rose-300" : n === 0 ? "text-amber-300" : "text-slate-200")} />
                      </label>
                      <span className={cn("block px-1 text-[11px]", n < 0 ? "text-rose-300/80" : "text-slate-500")}>{relDay(next, t.common)}</span>
                    </dd>
                  </div>
                </dl>
                <div className="space-y-1 text-[12.5px] lg:col-span-3">
                  {tx(fu?.observations, locale) && <p className="text-slate-300">{tx(fu?.observations, locale)}</p>}
                  {tx(fu?.pendingAction, locale) && <p className="flex gap-1.5 text-slate-400"><CalendarClock className="mt-0.5 h-3.5 w-3.5 shrink-0" />{tx(fu?.pendingAction, locale)}</p>}
                </div>
                <div className="flex flex-wrap gap-2 lg:col-span-2 lg:flex-col lg:items-stretch">
                  <button onClick={() => setContactFor(inv.id)} className={buttonClass({ variant: "secondary", size: "sm" })}><MessageSquarePlus className="h-3.5 w-3.5" /> {f.registerContact}</button>
                  <div className="flex gap-2">
                    <button onClick={() => { changeInvoiceStatus(inv.id, "accepted"); notify(fmt(f.accepted, { n: inv.number })); }} className={buttonClass({ variant: "ghost", size: "sm", className: "flex-1 text-teal-300 hover:text-teal-200" })} title={f.markAccepted}><Check className="h-3.5 w-3.5" /> <span className="lg:sr-only 2xl:not-sr-only">{f.markAccepted}</span></button>
                    <button onClick={() => { changeInvoiceStatus(inv.id, "rejected"); notify(fmt(f.rejected, { n: inv.number }), "warning"); }} className={buttonClass({ variant: "ghost", size: "sm", className: "text-rose-300 hover:text-rose-200" })} title={f.markRejected} aria-label={f.markRejected}><X className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {contactFor && <ContactForm open onClose={() => setContactFor(null)} invoiceId={contactFor} />}
    </>
  );
}
