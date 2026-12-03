"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useOps } from "@/features/ops/state/OpsProvider";
import type { Invoice } from "@/features/ops/domain/types";
import { fmt, todayISO, tx } from "@/features/ops/lib/format";
import { Field, Modal, Select } from "./ui";
import { useToast } from "@/components/ui/Toast";

type Values = { number: string; clientId: string; issueDate: string; dueDate: string; amount: string; poNumber: string; description: string };

export function InvoiceForm({ open, onClose, invoice, onCreated }: { open: boolean; onClose: () => void; invoice?: Invoice; onCreated?: (inv: Invoice) => void }) {
  const { state, t, locale, createInvoice, updateInvoice } = useOps();
  const { notify } = useToast();
  const f = t.invoices.form;

  const suggestNumber = () => {
    const y = new Date().getFullYear();
    const max = state.invoices.filter((i) => i.number.startsWith(`FV-${y}-`)).reduce((m, i) => Math.max(m, Number(i.number.split("-")[2]) || 0), 0);
    return `FV-${y}-${String(max + 1).padStart(4, "0")}`;
  };
  const initial = (): Values =>
    invoice
      ? { number: invoice.number, clientId: invoice.clientId, issueDate: invoice.issueDate, dueDate: invoice.dueDate, amount: String(invoice.amount), poNumber: invoice.poNumber, description: tx(invoice.description, locale) }
      : { number: suggestNumber(), clientId: state.clients[0].id, issueDate: todayISO(), dueDate: (() => { const d = new Date(); d.setDate(d.getDate() + 30); return d.toISOString().slice(0, 10); })(), amount: "", poNumber: "", description: "" };

  const [v, setV] = useState<Values>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (open) { setV(initial()); setErrors({}); } }, [open, invoice?.id]);

  const set = (k: keyof Values, val: string) => setV((p) => ({ ...p, [k]: val }));

  function validate() {
    const e: Partial<Record<keyof Values, string>> = {};
    (["number", "clientId", "issueDate", "dueDate", "poNumber", "description"] as const).forEach((k) => !v[k].trim() && (e[k] = t.common.fieldRequired));
    const amount = Number(v.amount.replace(",", "."));
    if (!(amount > 0) || amount > 10_000_000) e.amount = t.common.invalidAmount;
    if (!e.number && state.invoices.some((i) => i.number.toLowerCase() === v.number.trim().toLowerCase() && i.id !== invoice?.id)) e.number = f.duplicateNumber;
    if (!e.dueDate && v.dueDate < v.issueDate) e.dueDate = f.dueBeforeIssue;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    const data = {
      number: v.number.trim(),
      clientId: v.clientId,
      issueDate: v.issueDate,
      dueDate: v.dueDate,
      amount: Math.round(Number(v.amount.replace(",", ".")) * 100) / 100,
      poNumber: v.poNumber.trim(),
      // keep bilingual seed text if the user did not change it
      description: invoice && tx(invoice.description, locale) === v.description.trim() ? invoice.description : v.description.trim(),
    };
    if (invoice) {
      updateInvoice(invoice.id, data);
      notify(fmt(t.invoices.updated, { n: data.number }));
    } else {
      const created = createInvoice(data);
      notify(fmt(t.invoices.created, { n: data.number }));
      onCreated?.(created);
    }
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={invoice ? f.titleEdit : f.titleNew}
      closeLabel={t.common.close}
      footer={
        <>
          <button type="button" className={buttonClass({ variant: "secondary" })} onClick={onClose}>{t.common.cancel}</button>
          <button type="submit" form="invoice-form" className={buttonClass()}>{invoice ? t.common.saveChanges : t.common.create}</button>
        </>
      }
    >
      <form id="invoice-form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        {!invoice && (
          <p className="flex items-start gap-2 rounded-lg border border-amber-400/25 bg-amber-400/[0.06] p-3 text-xs leading-relaxed text-amber-200/90 sm:col-span-2">
            <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0" /> {f.demoWarning}
          </p>
        )}
        <Field label={f.number} htmlFor="if-number" error={errors.number}>
          <input id="if-number" className="field font-mono" value={v.number} onChange={(e) => set("number", e.target.value)} maxLength={30} aria-invalid={!!errors.number} />
        </Field>
        <Field label={f.client} htmlFor="if-client" error={errors.clientId}>
          <Select id="if-client" size="md" label={f.client} value={v.clientId} onChange={(x) => set("clientId", x)} options={state.clients.map((c) => ({ value: c.id, label: c.name }))} />
        </Field>
        <Field label={f.issueDate} htmlFor="if-issue" error={errors.issueDate}>
          <input id="if-issue" type="date" className="field" value={v.issueDate} onChange={(e) => set("issueDate", e.target.value)} aria-invalid={!!errors.issueDate} />
        </Field>
        <Field label={f.dueDate} htmlFor="if-due" error={errors.dueDate}>
          <input id="if-due" type="date" className="field" value={v.dueDate} onChange={(e) => set("dueDate", e.target.value)} aria-invalid={!!errors.dueDate} />
        </Field>
        <Field label={f.amount} htmlFor="if-amount" error={errors.amount}>
          <input id="if-amount" inputMode="decimal" className="field tabular-nums" value={v.amount} onChange={(e) => set("amount", e.target.value.replace(/[^0-9.,]/g, ""))} placeholder="0,00" aria-invalid={!!errors.amount} />
        </Field>
        <Field label={f.po} htmlFor="if-po" error={errors.poNumber}>
          <input id="if-po" className="field font-mono" value={v.poNumber} onChange={(e) => set("poNumber", e.target.value)} placeholder="PO-45…" maxLength={40} aria-invalid={!!errors.poNumber} />
        </Field>
        <Field label={f.description} htmlFor="if-desc" error={errors.description} className="sm:col-span-2">
          <textarea id="if-desc" rows={3} className="field resize-y" value={v.description} onChange={(e) => set("description", e.target.value)} maxLength={500} aria-invalid={!!errors.description} />
        </Field>
      </form>
    </Modal>
  );
}
