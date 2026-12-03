"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { contactChannels, type ContactChannel } from "@/features/ops/domain/types";
import { fmt, tx } from "@/features/ops/lib/format";
import { Field, Modal } from "./ui";
import { cn } from "@/lib/cn";

export function ContactForm({ open, onClose, invoiceId }: { open: boolean; onClose: () => void; invoiceId: string }) {
  const { index, t, locale, logContact } = useOps();
  const { notify } = useToast();
  const f = t.followUp.form;
  const inv = index.invoices.get(invoiceId);
  const fu = index.followUps.get(invoiceId);
  const plus = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const init = () => ({ channel: "email" as ContactChannel, note: "", nextDate: plus(7), observations: tx(fu?.observations, locale), pendingAction: tx(fu?.pendingAction, locale) });
  const [v, setV] = useState(init);
  const [err, setErr] = useState<string>();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (open) { setV(init()); setErr(undefined); } }, [open, invoiceId]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!v.note.trim()) return setErr(t.common.fieldRequired);
    logContact(invoiceId, v);
    notify(fmt(t.followUp.contactLogged, { n: inv?.number ?? "" }));
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={fmt(f.title, { n: inv?.number ?? "" })}
      closeLabel={t.common.close}
      footer={
        <>
          <button type="button" className={buttonClass({ variant: "secondary" })} onClick={onClose}>{t.common.cancel}</button>
          <button type="submit" form="contact-form" className={buttonClass()}>{t.common.save}</button>
        </>
      }
    >
      <form id="contact-form" onSubmit={submit} noValidate className="space-y-4">
        <fieldset>
          <legend className="mb-1.5 text-[13px] font-medium text-slate-200">{f.channel}</legend>
          <div className="grid grid-cols-3 gap-2">
            {contactChannels.map((c) => (
              <label key={c} className={cn("flex cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-[13px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal-500", v.channel === c ? "border-violet-500/60 bg-violet-500/15 text-paper" : "border-white/10 text-slate-400 hover:text-paper")}>
                <input type="radio" name="channel" value={c} checked={v.channel === c} onChange={() => setV((p) => ({ ...p, channel: c }))} className="sr-only" />
                {t.channel[c]}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label={f.note} htmlFor="cf-note" error={err}>
          <textarea id="cf-note" rows={3} className="field resize-y" placeholder={f.notePlaceholder} value={v.note} onChange={(e) => setV((p) => ({ ...p, note: e.target.value }))} maxLength={800} aria-invalid={!!err} />
        </Field>
        <Field label={f.nextDate} htmlFor="cf-next">
          <input id="cf-next" type="date" className="field" value={v.nextDate} onChange={(e) => setV((p) => ({ ...p, nextDate: e.target.value }))} />
        </Field>
        <Field label={f.observations} htmlFor="cf-obs">
          <input id="cf-obs" className="field" value={v.observations} onChange={(e) => setV((p) => ({ ...p, observations: e.target.value }))} maxLength={300} />
        </Field>
        <Field label={f.pendingAction} htmlFor="cf-act">
          <input id="cf-act" className="field" value={v.pendingAction} onChange={(e) => setV((p) => ({ ...p, pendingAction: e.target.value }))} maxLength={300} />
        </Field>
      </form>
    </Modal>
  );
}
