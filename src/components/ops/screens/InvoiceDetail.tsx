"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Pencil, Plus, AlertTriangle, Clock, Eye, Phone, Mail, Globe, MessageSquarePlus, CalendarClock } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useToast } from "@/components/ui/Toast";
import { useOps } from "@/features/ops/state/OpsProvider";
import { invoiceStatuses, type DocumentRec, type Incident, type InvoiceStatus } from "@/features/ops/domain/types";
import { date, dateTime, daysBetween, fmt, money, relDay, tx } from "@/features/ops/lib/format";
import { opsBase } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { Avatar, Badge, Card, EmptyState, PriorityLabel, Select, docStatusTone, incidentStatusTone, invoiceStatusTone } from "../ui";
import { InvoiceForm } from "../InvoiceForm";
import { IncidentForm } from "../IncidentForm";
import { ContactForm } from "../ContactForm";
import { DocumentPreview } from "../DocumentPreview";
import { describeEvent, eventDot } from "../history";

const channelIcon = { email: Mail, phone: Phone, portal: Globe };

export function InvoiceDetail({ id }: { id: string }) {
  const { state, index, t, locale, changeInvoiceStatus } = useOps();
  const { notify } = useToast();
  const base = opsBase(locale);
  const d = t.invoices.detail;
  const inv = index.invoices.get(id);

  const [editing, setEditing] = useState(false);
  const [newStatus, setNewStatus] = useState<InvoiceStatus | "">("");
  const [note, setNote] = useState("");
  const [incidentForm, setIncidentForm] = useState<{ open: boolean; incident?: Incident }>({ open: false });
  const [contactOpen, setContactOpen] = useState(false);
  const [previewId, setPreviewId] = useState<string | null>(null);

  if (!inv) {
    return (
      <Card>
        <EmptyState text={t.invoices.notFound} action={<Link href={`${base}/invoices`} className={buttonClass({ variant: "secondary", size: "sm" })}>{d.back}</Link>} />
      </Card>
    );
  }

  const client = index.clients.get(inv.clientId)!;
  const docs = index.docsByInvoice.get(inv.id) ?? [];
  const incidents = index.incidentsByInvoice.get(inv.id) ?? [];
  const followUp = index.followUps.get(inv.id);
  const history = state.history.filter((h) => h.invoiceId === inv.id);
  const missing = index.missingRequired(inv);
  const lastStatusAt = history.find((h) => h.kind === "status")?.at ?? inv.createdAt;
  const daysIn = Math.floor(daysBetween(lastStatusAt, new Date().toISOString()));
  const target = state.settings.statusTargets[inv.status];
  const over = target > 0 && daysIn > target && !["accepted", "closed"].includes(inv.status);
  const previewDoc: DocumentRec | null = previewId ? state.documents.find((x) => x.id === previewId) ?? null : null;
  const fieldLabels: Record<string, string> = { number: t.invoices.form.number, clientId: t.invoices.form.client, issueDate: t.invoices.form.issueDate, dueDate: t.invoices.form.dueDate, amount: t.invoices.form.amount, poNumber: t.invoices.form.po, description: t.invoices.form.description };

  function applyStatus() {
    if (!newStatus || !inv) return;
    changeInvoiceStatus(inv.id, newStatus, note);
    notify(fmt(d.statusChanged, { s: t.invoiceStatus[newStatus] }));
    setNewStatus("");
    setNote("");
  }

  const ChannelIcon = channelIcon[client.channel];

  return (
    <>
      <Link href={`${base}/invoices`} className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-slate-400 hover:text-paper">
        <ArrowLeft className="h-3.5 w-3.5" /> {d.back}
      </Link>

      {/* header */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-2xl font-semibold tracking-tight text-paper">{inv.number}</h1>
            <Badge tone={invoiceStatusTone[inv.status]}>{t.invoiceStatus[inv.status]}</Badge>
          </div>
          <p className="mt-1.5 text-slate-300">{client.name} <span className="text-slate-500">· {t.sector[client.sector]}</span></p>
          <p className={cn("mt-2 inline-flex items-center gap-1.5 text-xs", over ? "text-amber-300" : "text-slate-500")}>
            <Clock className="h-3.5 w-3.5" /> {fmt(d.daysInStatus, { n: daysIn })}
            {over && <> · {fmt(d.overTarget, { n: target })}</>}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={buttonClass({ variant: "secondary", size: "sm" })} onClick={() => setEditing(true)}>
            <Pencil className="h-3.5 w-3.5" /> {t.common.edit}
          </button>
          <button className={buttonClass({ size: "sm" })} onClick={() => setIncidentForm({ open: true })}>
            <Plus className="h-3.5 w-3.5" /> {d.registerIncident}
          </button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          {/* summary */}
          <Card title={d.summary}>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
              <div><dt className="text-xs text-slate-500">{d.amount}</dt><dd className="mt-1 font-display text-xl font-bold tabular-nums text-paper">{money(inv.amount, locale)}</dd><dd className="text-[11px] text-slate-500">{t.common.vatExcluded}</dd></div>
              <div><dt className="text-xs text-slate-500">{d.issueDate}</dt><dd className="mt-1 text-slate-200">{date(inv.issueDate, locale)}</dd></div>
              <div><dt className="text-xs text-slate-500">{d.dueDate}</dt><dd className="mt-1 text-slate-200">{date(inv.dueDate, locale)}</dd><dd className="text-[11px] text-slate-500">{relDay(inv.dueDate, t.common)}</dd></div>
              <div><dt className="text-xs text-slate-500">{d.po}</dt><dd className="mt-1 font-mono text-[13px] text-slate-200">{inv.poNumber}</dd></div>
              <div><dt className="text-xs text-slate-500">{d.client}</dt><dd className="mt-1 text-slate-200">{client.name}</dd></div>
              <div><dt className="text-xs text-slate-500">{d.channel}</dt><dd className="mt-1 inline-flex items-center gap-1.5 text-slate-200"><ChannelIcon className="h-3.5 w-3.5 text-slate-400" />{t.channel[client.channel]}</dd></div>
              <div className="sm:col-span-3"><dt className="text-xs text-slate-500">{d.description}</dt><dd className="mt-1 text-slate-200">{tx(inv.description, locale)}</dd></div>
            </dl>
          </Card>

          {/* documents */}
          <Card title={d.documents} bodyClass="p-0" actions={<span className="text-xs tabular-nums text-slate-500">{docs.filter((x) => x.status === "validated").length}/{docs.length}</span>}>
            {missing.length > 0 && !["accepted", "closed"].includes(inv.status) && (
              <p className="flex items-center gap-2 border-b border-white/[0.06] bg-amber-400/[0.05] px-5 py-2.5 text-xs text-amber-300">
                <AlertTriangle className="h-3.5 w-3.5" /> {d.requiredDocsMissing} ({missing.map((m) => t.docType[m]).join(", ")})
              </p>
            )}
            <ul className="divide-y divide-white/[0.05]">
              {docs.map((doc) => (
                <li key={doc.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-mono text-[13px] text-slate-200">{doc.fileName}</p>
                    <p className="text-xs text-slate-500">{t.docType[doc.type]}</p>
                  </div>
                  <Badge tone={docStatusTone[doc.status]}>{t.docStatus[doc.status]}</Badge>
                  <button onClick={() => setPreviewId(doc.id)} className="rounded-md p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-paper" aria-label={`${t.documents.preview} ${doc.fileName}`}>
                    <Eye className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          {/* incidents */}
          <Card title={d.incidents} bodyClass="p-0" actions={<button onClick={() => setIncidentForm({ open: true })} className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-paper"><Plus className="h-3.5 w-3.5" />{d.registerIncident}</button>}>
            {incidents.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-slate-500">{d.noIncidents}</p>
            ) : (
              <ul className="divide-y divide-white/[0.05]">
                {incidents.map((i) => (
                  <li key={i.id}>
                    <button onClick={() => setIncidentForm({ open: true, incident: i })} className="w-full px-5 py-3.5 text-left transition-colors hover:bg-white/[0.02]">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="font-mono text-[12.5px] text-slate-400">{i.code}</span>
                        <span className="text-[13.5px] font-medium text-paper">{t.incidentType[i.type]}</span>
                        <Badge tone={incidentStatusTone[i.status]}>{t.incidentStatus[i.status]}</Badge>
                        <span className="ml-auto"><PriorityLabel p={i.priority} label={t.priority[i.priority]} /></span>
                      </div>
                      <p className="mt-1.5 text-[13px] text-slate-400">{tx(i.description, locale)}</p>
                      {i.status !== "resolved" && (
                        <p className="mt-1.5 text-xs text-slate-500">→ {tx(i.nextAction, locale)} {i.nextActionDate && <span className="text-slate-400">· {relDay(i.nextActionDate, t.common)}</span>}</p>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="space-y-4">
          {/* status change */}
          <Card title={d.changeStatus}>
            <div className="space-y-3">
              <Select label={d.newStatus} size="md" value={newStatus} onChange={(v) => setNewStatus(v as InvoiceStatus)} options={[{ value: "", label: `${d.newStatus}…` }, ...invoiceStatuses.filter((s) => s !== inv.status).map((s) => ({ value: s, label: t.invoiceStatus[s] }))]} />
              {newStatus && <p className="text-xs leading-relaxed text-slate-400">{t.invoiceStatusDesc[newStatus]}</p>}
              <input className="field" placeholder={d.statusNotePlaceholder} aria-label={d.statusNote} value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} />
              <button disabled={!newStatus} onClick={applyStatus} className={buttonClass({ className: "w-full" })}>{d.apply}</button>
            </div>
          </Card>

          {/* follow-up */}
          <Card title={d.followUp} actions={<button onClick={() => setContactOpen(true)} className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-paper"><MessageSquarePlus className="h-3.5 w-3.5" />{t.followUp.registerContact}</button>}>
            {!followUp ? (
              <div className="text-center">
                <p className="text-sm text-slate-500">{d.noFollowUp}</p>
                <button onClick={() => setContactOpen(true)} className={buttonClass({ variant: "secondary", size: "sm", className: "mt-3" })}>{d.createFollowUp}</button>
              </div>
            ) : (
              <div className="space-y-3 text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">{t.followUp.col.next}</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-200"><CalendarClock className="h-3.5 w-3.5 text-slate-400" />{date(followUp.nextFollowUp, locale)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">{t.followUp.col.lastContact}</span>
                  <span className="text-slate-200">{followUp.lastContact ? date(followUp.lastContact, locale) : t.followUp.noContact}</span>
                </div>
                {tx(followUp.observations, locale) && <p className="rounded-lg bg-white/[0.03] p-3 text-slate-300">{tx(followUp.observations, locale)}</p>}
                {followUp.contacts.length > 0 && (
                  <ul className="space-y-2 border-t border-white/[0.06] pt-3">
                    {followUp.contacts.slice(0, 4).map((c) => {
                      const Icon = channelIcon[c.channel];
                      return (
                        <li key={c.id} className="flex gap-2.5">
                          <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                          <div>
                            <p className="text-slate-300">{tx(c.note, locale)}</p>
                            <p className="text-[11px] text-slate-500">{dateTime(c.at, locale)} · {index.users.get(c.userId)?.name}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </Card>

          {/* history */}
          <Card title={d.history}>
            <ol className="relative space-y-4 before:absolute before:bottom-1 before:left-[3px] before:top-1 before:w-px before:bg-white/[0.08]">
              {history.map((h) => {
                const user = index.users.get(h.userId);
                return (
                  <li key={h.id} className="relative pl-5">
                    <span className={cn("absolute left-0 top-1.5 h-[7px] w-[7px] rounded-full ring-4 ring-night-850", eventDot[h.kind])} aria-hidden />
                    <p className="text-[13px] text-slate-200">{describeEvent(h, t, fieldLabels)}</p>
                    {h.kind === "status" && h.note && <p className="mt-0.5 text-xs italic text-slate-400">“{tx(h.note, locale)}”</p>}
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                      {user && <Avatar name={user.name} className="h-4 w-4 text-[7px]" />}
                      {dateTime(h.at, locale)} · {user?.name}
                    </p>
                  </li>
                );
              })}
            </ol>
          </Card>
        </div>
      </div>

      <InvoiceForm open={editing} onClose={() => setEditing(false)} invoice={inv} />
      <IncidentForm open={incidentForm.open} onClose={() => setIncidentForm({ open: false })} incident={incidentForm.incident} presetInvoiceId={inv.id} />
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} invoiceId={inv.id} />
      <DocumentPreview doc={previewDoc} onClose={() => setPreviewId(null)} />
    </>
  );
}
