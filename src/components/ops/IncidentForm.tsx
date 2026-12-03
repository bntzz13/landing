"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { incidentStatuses, incidentTypes, priorities, type Incident, type IncidentStatus, type IncidentType, type Priority } from "@/features/ops/domain/types";
import { dateTime, fmt, tx } from "@/features/ops/lib/format";
import { Drawer, Field, Select } from "./ui";

type Values = { type: IncidentType; invoiceId: string; description: string; priority: Priority; ownerId: string; status: IncidentStatus; nextAction: string; nextActionDate: string; markInvoice: boolean };

export function IncidentForm({ open, onClose, incident, presetInvoiceId }: { open: boolean; onClose: () => void; incident?: Incident; presetInvoiceId?: string }) {
  const { state, index, t, locale, createIncident, updateIncident } = useOps();
  const { notify } = useToast();
  const f = t.incidents.form;

  const initial = (): Values =>
    incident
      ? { type: incident.type, invoiceId: incident.invoiceId, description: tx(incident.description, locale), priority: incident.priority, ownerId: incident.ownerId, status: incident.status, nextAction: tx(incident.nextAction, locale), nextActionDate: incident.nextActionDate ?? "", markInvoice: false }
      : { type: "wrongPO", invoiceId: presetInvoiceId ?? "", description: "", priority: "medium", ownerId: state.settings.preferences.currentUserId, status: "open", nextAction: "", nextActionDate: "", markInvoice: true };
  const [v, setV] = useState<Values>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (open) { setV(initial()); setErrors({}); } }, [open, incident?.id, presetInvoiceId]);
  const set = <K extends keyof Values>(k: K, val: Values[K]) => setV((p) => ({ ...p, [k]: val }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Partial<Record<keyof Values, string>> = {};
    if (!v.invoiceId) err.invoiceId = t.common.fieldRequired;
    if (!v.description.trim()) err.description = t.common.fieldRequired;
    if (!v.nextAction.trim() && v.status !== "resolved") err.nextAction = t.common.fieldRequired;
    setErrors(err);
    if (Object.keys(err).length) return;
    const keep = (orig: Incident["description"] | undefined, typed: string) => (orig && tx(orig, locale) === typed.trim() ? orig : typed.trim());
    if (incident) {
      updateIncident(incident.id, {
        type: v.type, priority: v.priority, ownerId: v.ownerId, status: v.status,
        description: keep(incident.description, v.description), nextAction: keep(incident.nextAction, v.nextAction), nextActionDate: v.nextActionDate || undefined,
      });
      notify(fmt(v.status === "resolved" && incident.status !== "resolved" ? t.incidents.resolved : t.incidents.updated, { code: incident.code }));
    } else {
      const created = createIncident({ type: v.type, invoiceId: v.invoiceId, description: v.description.trim(), priority: v.priority, ownerId: v.ownerId, nextAction: v.nextAction.trim(), nextActionDate: v.nextActionDate || undefined }, v.markInvoice);
      notify(fmt(t.incidents.created, { code: created.code }));
    }
    onClose();
  }

  const invoiceOptions = [...state.invoices].sort((a, b) => b.number.localeCompare(a.number)).map((i) => ({ value: i.id, label: `${i.number} · ${index.clients.get(i.clientId)?.name}` }));
  const linked = index.invoices.get(v.invoiceId);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={incident ? fmt(f.titleEdit, { code: incident.code }) : f.titleNew}
      subtitle={incident ? `${f.createdAt}: ${dateTime(incident.createdAt, locale)}` : undefined}
      closeLabel={t.common.close}
      footer={
        <>
          {incident && incident.status !== "resolved" && (
            <button type="button" className={buttonClass({ variant: "teal", size: "md", className: "mr-auto" })} onClick={() => { updateIncident(incident.id, { status: "resolved" }); notify(fmt(t.incidents.resolved, { code: incident.code })); onClose(); }}>
              <CheckCircle2 className="h-4 w-4" /> {t.incidents.resolve}
            </button>
          )}
          <button type="button" className={buttonClass({ variant: "secondary" })} onClick={onClose}>{t.common.cancel}</button>
          <button type="submit" form="incident-form" className={buttonClass()}>{incident ? t.common.saveChanges : t.common.create}</button>
        </>
      }
    >
      <form id="incident-form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <Field label={f.invoice} htmlFor="in-inv" error={errors.invoiceId} className="sm:col-span-2">
          {incident || presetInvoiceId ? (
            <p className="field cursor-default font-mono text-slate-300">{linked?.number} · <span className="font-sans">{linked ? index.clients.get(linked.clientId)?.name : ""}</span></p>
          ) : (
            <Select id="in-inv" size="md" label={f.invoice} value={v.invoiceId} onChange={(x) => set("invoiceId", x)} options={[{ value: "", label: "—" }, ...invoiceOptions]} />
          )}
        </Field>
        <Field label={f.type} htmlFor="in-type">
          <Select id="in-type" size="md" label={f.type} value={v.type} onChange={(x) => set("type", x as IncidentType)} options={incidentTypes.map((x) => ({ value: x, label: t.incidentType[x] }))} />
        </Field>
        <Field label={f.priority} htmlFor="in-prio">
          <Select id="in-prio" size="md" label={f.priority} value={v.priority} onChange={(x) => set("priority", x as Priority)} options={priorities.map((x) => ({ value: x, label: t.priority[x] }))} />
        </Field>
        <Field label={f.description} htmlFor="in-desc" error={errors.description} className="sm:col-span-2">
          <textarea id="in-desc" rows={3} className="field resize-y" placeholder={f.descriptionPlaceholder} value={v.description} onChange={(e) => set("description", e.target.value)} maxLength={1000} aria-invalid={!!errors.description} />
        </Field>
        <Field label={f.owner} htmlFor="in-owner">
          <Select id="in-owner" size="md" label={f.owner} value={v.ownerId} onChange={(x) => set("ownerId", x)} options={state.users.filter((u) => u.active || u.id === v.ownerId).map((u) => ({ value: u.id, label: u.name }))} />
        </Field>
        {incident ? (
          <Field label={f.status} htmlFor="in-status">
            <Select id="in-status" size="md" label={f.status} value={v.status} onChange={(x) => set("status", x as IncidentStatus)} options={incidentStatuses.map((x) => ({ value: x, label: t.incidentStatus[x] }))} />
          </Field>
        ) : (
          <div className="hidden sm:block" />
        )}
        <Field label={f.nextAction} htmlFor="in-next" error={errors.nextAction} className="sm:col-span-2">
          <textarea id="in-next" rows={2} className="field resize-y" placeholder={f.nextActionPlaceholder} value={v.nextAction} onChange={(e) => set("nextAction", e.target.value)} maxLength={500} aria-invalid={!!errors.nextAction} />
        </Field>
        <Field label={f.nextActionDate} htmlFor="in-nextdate">
          <input id="in-nextdate" type="date" className="field" value={v.nextActionDate} onChange={(e) => set("nextActionDate", e.target.value)} />
        </Field>
        {!incident && (
          <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-slate-300 sm:col-span-2">
            <input type="checkbox" className="mt-0.5 h-4 w-4 accent-violet-500" checked={v.markInvoice} onChange={(e) => set("markInvoice", e.target.checked)} />
            {f.setInvoiceStatus}
          </label>
        )}
      </form>
    </Drawer>
  );
}
