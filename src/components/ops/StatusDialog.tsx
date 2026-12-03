"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { invoiceStatuses, type InvoiceStatus } from "@/features/ops/domain/types";
import { useOps } from "@/features/ops/state/OpsProvider";
import { fmt } from "@/features/ops/lib/format";
import { Field, Modal, Select } from "./ui";

/** Change the status of one or several invoices (with optional note recorded in each history). */
export function StatusDialog({ ids, onClose, onDone }: { ids: string[]; onClose: () => void; onDone?: () => void }) {
  const { t, index, changeInvoiceStatus } = useOps();
  const { notify } = useToast();
  const d = t.invoices.detail;
  const b = t.invoices.bulk;
  const [to, setTo] = useState<InvoiceStatus | "">("");
  const [note, setNote] = useState("");
  const open = ids.length > 0;
  useEffect(() => {
    if (open) {
      setTo("");
      setNote("");
    }
  }, [open]);

  const single = ids.length === 1 ? index.invoices.get(ids[0]) : undefined;
  function apply() {
    if (!to) return;
    let changed = 0;
    for (const id of ids) {
      const inv = index.invoices.get(id);
      if (!inv || inv.status === to) continue;
      changeInvoiceStatus(id, to, note);
      changed++;
    }
    const skipped = ids.length - changed;
    const msg = single ? fmt(d.statusChanged, { s: t.invoiceStatus[to] }) : fmt(b.applied, { s: t.invoiceStatus[to], n: changed });
    notify(skipped && !single ? `${msg} · ${fmt(b.unchanged, { n: skipped })}` : msg);
    onDone?.();
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      closeLabel={t.common.close}
      title={single ? fmt(b.dialogTitleOne, { n: single.number }) : fmt(b.dialogTitle, { n: ids.length })}
      footer={
        <>
          <button className={buttonClass({ variant: "secondary" })} onClick={onClose}>{t.common.cancel}</button>
          <button className={buttonClass()} onClick={apply} disabled={!to}>{d.apply}</button>
        </>
      }
    >
      <div className="space-y-4">
        <Field label={d.newStatus} htmlFor="bulk-status">
          <Select
            id="bulk-status"
            size="md"
            label={d.newStatus}
            value={to}
            onChange={(v) => setTo(v as InvoiceStatus)}
            options={[{ value: "", label: "—" }, ...invoiceStatuses.filter((s) => s !== single?.status).map((s) => ({ value: s, label: t.invoiceStatus[s] }))]}
          />
        </Field>
        <Field label={d.statusNote} htmlFor="bulk-note">
          <textarea id="bulk-note" className="field min-h-[80px]" value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} placeholder={d.statusNotePlaceholder} />
        </Field>
      </div>
    </Modal>
  );
}
