"use client";

import { FileQuestion, Check, Clock, X as XIcon } from "lucide-react";
import { useOps } from "@/features/ops/state/OpsProvider";
import { useToast } from "@/components/ui/Toast";
import { docTypes, type DocStatus, type DocType, type DocumentRec } from "@/features/ops/domain/types";
import { date, fmt, money, tx } from "@/features/ops/lib/format";
import { cn } from "@/lib/cn";
import { Badge, Drawer, Field, Select, docStatusTone } from "./ui";
import { AntebicSymbol } from "@/components/brand/Logo";

/** Drawer with a rendered sample of the document (no real files exist in the demo). */
export function DocumentPreview({ doc, onClose }: { doc: DocumentRec | null; onClose: () => void }) {
  const { t, locale, index, state, updateDocument } = useOps();
  const { notify } = useToast();
  if (!doc) return null;
  const inv = index.invoices.get(doc.invoiceId);
  const client = inv ? index.clients.get(inv.clientId) : undefined;
  const p = t.documents.previewFields;
  const setStatus = (s: DocStatus) => {
    updateDocument(doc.id, { status: s });
    notify(t.documents.updated);
  };
  const actions: { s: DocStatus; label: string; icon: typeof Check }[] = [
    { s: "validated", label: t.documents.markValidated, icon: Check },
    { s: "pending", label: t.documents.markPending, icon: Clock },
    { s: "missing", label: t.documents.markMissing, icon: XIcon },
  ];

  return (
    <Drawer
      open
      wide
      onClose={onClose}
      title={doc.fileName}
      subtitle={<span className="flex flex-wrap items-center gap-2">{t.docType[doc.type]} · <span className="font-mono">{inv?.number}</span> · {client?.name}</span>}
      closeLabel={t.common.close}
    >
      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <Field label={t.documents.classify} htmlFor="dp-type">
          <Select id="dp-type" size="md" label={t.documents.classify} value={doc.type} onChange={(v) => { updateDocument(doc.id, { type: v as DocType }); notify(t.documents.updated); }} options={docTypes.map((d) => ({ value: d, label: t.docType[d] }))} />
        </Field>
        <div>
          <p className="mb-1.5 text-[13px] font-medium text-slate-200">{t.common.status}</p>
          <div className="flex flex-wrap gap-1.5">
            {actions.map((a) => (
              <button
                key={a.s}
                onClick={() => setStatus(a.s)}
                aria-pressed={doc.status === a.s}
                className={cn("inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-[13px] transition-colors", doc.status === a.s ? docStatusTone[a.s] : "border-white/10 text-slate-400 hover:text-paper")}
              >
                <a.icon className="h-3.5 w-3.5" /> {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {doc.status === "missing" ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-rose-400/30 bg-rose-400/[0.04] px-6 py-16 text-center">
          <FileQuestion className="h-10 w-10 text-rose-300" strokeWidth={1.4} />
          <p className="mt-4 font-display font-semibold text-paper">{t.documents.notReceived}</p>
          <p className="mt-1 max-w-sm text-sm text-slate-400">{t.documents.notReceivedText}</p>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-lg bg-[#F7F8FB] p-6 text-[#1A2140] shadow-inner sm:p-8">
          {/* watermark */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
            <span className="-rotate-[24deg] whitespace-nowrap font-display text-xl font-extrabold tracking-[0.2em] text-[#795BFF]/[0.14] sm:text-2xl">{t.documents.sample}</span>
          </div>
          <div className="relative">
            <div className="flex items-start justify-between gap-4 border-b border-[#1A2140]/10 pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#5B6488]">{t.docType[doc.type]}</p>
                <p className="mt-1 font-mono text-lg font-semibold">{doc.fileName.replace(/\.pdf$/, "")}</p>
              </div>
              <div className="flex items-center gap-2 text-right">
                <div>
                  <p className="text-xs font-semibold">{state.settings.company.name}</p>
                  <p className="text-[10px] text-[#5B6488]">{state.settings.company.taxId}</p>
                </div>
                <AntebicSymbol className="h-7 w-7 opacity-80" />
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 py-4 text-[12.5px]">
              <div><dt className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.issuer}</dt><dd className="mt-0.5 font-medium">{state.settings.company.name}</dd></div>
              <div><dt className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.recipient}</dt><dd className="mt-0.5 font-medium">{client?.name}</dd></div>
              <div><dt className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.reference}</dt><dd className="mt-0.5 font-mono">{doc.type === "purchaseOrder" ? inv?.poNumber : inv?.number}</dd></div>
              <div><dt className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.date}</dt><dd className="mt-0.5">{date(inv?.issueDate, locale)}</dd></div>
            </dl>
            <div className="rounded-md border border-[#1A2140]/10 bg-white/70 p-4 text-[12.5px]">
              <p className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.concept}</p>
              <p className="mt-1">{tx(inv?.description, locale)}</p>
              {doc.type === "workReport" && (
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#1A2140]/10 pt-3">
                  <div><p className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.technician}</p><p className="mt-0.5">{index.users.get("u2")?.name}</p></div>
                  <div><p className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.hours}</p><p className="mt-0.5 tabular-nums">{(Number(doc.id.replace(/\D/g, "")) % 9) + 2} h</p></div>
                </div>
              )}
              {doc.type === "deliveryNote" && (
                <div className="mt-4 border-t border-[#1A2140]/10 pt-3"><p className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.material}</p><p className="mt-0.5">—</p></div>
              )}
            </div>
            <div className="mt-4 flex items-end justify-between gap-4 text-[12.5px]">
              {(doc.type === "workReport" || doc.type === "deliveryNote") ? (
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.signature}</p>
                  <p className={cn("mt-1 font-medium", doc.status === "validated" ? "text-[#0F7F70]" : "text-[#A86A10]")}>{doc.status === "validated" ? p.signed : p.unsigned}</p>
                </div>
              ) : <span />}
              {(doc.type === "invoice" || doc.type === "purchaseOrder") && inv && (
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-[#5B6488]">{p.total}</p>
                  <p className="mt-0.5 font-display text-xl font-bold tabular-nums">{money(inv.amount, locale)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <Badge tone={docStatusTone[doc.status]}>{t.docStatus[doc.status]}</Badge>
        <span>{fmt(t.documents.pages, { n: doc.pages })} · {date(doc.updatedAt, locale)}</span>
      </div>
    </Drawer>
  );
}
