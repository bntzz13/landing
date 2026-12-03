"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { OpsDictionary } from "@/i18n/ops";
import { useToast } from "@/components/ui/Toast";
import { LocalDemoRepository, type OpsRepository } from "../data/repository";
import type {
  ContactChannel, DocStatus, DocType, DocumentRec, FollowUp, HistoryPayload, Incident, Invoice, InvoiceStatus, OpsState, Settings, User,
} from "../domain/types";
import { todayISO } from "../lib/format";

type NewInvoice = Pick<Invoice, "number" | "clientId" | "issueDate" | "dueDate" | "amount" | "poNumber" | "description">;
type NewIncident = Pick<Incident, "type" | "invoiceId" | "description" | "priority" | "ownerId" | "nextAction" | "nextActionDate">;
type ContactInput = { channel: ContactChannel; note: string; nextDate: string; observations: string; pendingAction: string };

export interface OpsApi {
  state: OpsState;
  locale: Locale;
  t: OpsDictionary;
  // selectors
  index: ReturnType<typeof buildIndex>;
  // actions
  changeInvoiceStatus: (id: string, to: InvoiceStatus, note?: string) => void;
  createInvoice: (data: NewInvoice) => Invoice;
  updateInvoice: (id: string, patch: Partial<NewInvoice>) => void;
  createIncident: (data: NewIncident, markInvoice: boolean) => Incident;
  updateIncident: (id: string, patch: Partial<Omit<Incident, "id" | "code" | "createdAt">>) => void;
  updateDocument: (id: string, patch: Partial<Pick<DocumentRec, "type" | "status">>) => void;
  logContact: (invoiceId: string, input: ContactInput) => void;
  updateFollowUp: (invoiceId: string, patch: Partial<Pick<FollowUp, "nextFollowUp" | "observations" | "pendingAction">>) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  addUser: (u: Omit<User, "id">) => void;
  updateUser: (id: string, patch: Partial<User>) => void;
  removeUser: (id: string) => void;
  resetDemo: () => void;
}

const Ctx = createContext<OpsApi | null>(null);

const docPrefix: Record<DocType, string> = { invoice: "FV", purchaseOrder: "PO", workReport: "PT", deliveryNote: "ALB", receipt: "JUS" };

const uid = (p: string) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

/** Lookup maps derived from state (memoised per state version). */
function buildIndex(s: OpsState) {
  const clients = new Map(s.clients.map((c) => [c.id, c]));
  const users = new Map(s.users.map((u) => [u.id, u]));
  const invoices = new Map(s.invoices.map((i) => [i.id, i]));
  const docsByInvoice = new Map<string, DocumentRec[]>();
  s.documents.forEach((d) => docsByInvoice.set(d.invoiceId, [...(docsByInvoice.get(d.invoiceId) ?? []), d]));
  const incidentsByInvoice = new Map<string, Incident[]>();
  s.incidents.forEach((i) => incidentsByInvoice.set(i.invoiceId, [...(incidentsByInvoice.get(i.invoiceId) ?? []), i]));
  const followUps = new Map(s.followUps.map((f) => [f.invoiceId, f]));
  const openIncidents = (invoiceId: string) => (incidentsByInvoice.get(invoiceId) ?? []).filter((i) => i.status !== "resolved");
  /** Required doc types (per rules) that are missing or not validated for an invoice. */
  const missingRequired = (inv: Invoice): DocType[] => {
    const required = new Set(s.settings.docRules.filter((r) => r.required && (r.appliesTo === "all" || r.appliesTo === inv.clientId)).map((r) => r.docType));
    const docs = docsByInvoice.get(inv.id) ?? [];
    return [...required].filter((type) => !docs.some((d) => d.type === type && d.status !== "missing"));
  };
  return { clients, users, invoices, docsByInvoice, incidentsByInvoice, followUps, openIncidents, missingRequired };
}

export function OpsProvider({ children, locale, t, repository }: { children: React.ReactNode; locale: Locale; t: OpsDictionary; repository?: OpsRepository }) {
  const repo = useMemo(() => repository ?? new LocalDemoRepository(), [repository]);
  const [state, setState] = useState<OpsState | null>(null);
  const ref = useRef<OpsState | null>(null);
  const { notify, setDuration } = useToast();

  useEffect(() => {
    const loaded = repo.load();
    ref.current = loaded;
    setState(loaded);
  }, [repo]);

  useEffect(() => {
    if (state) setDuration(state.settings.preferences.toastSeconds * 1000);
  }, [state, setDuration]);

  /** Apply a mutation to a copy of the state, persist it and re-render. */
  const commit = useCallback(
    <R,>(producer: (draft: OpsState) => R): R => {
      const draft = structuredClone(ref.current!) as OpsState;
      const result = producer(draft);
      ref.current = draft;
      setState(draft);
      repo.save(draft);
      return result;
    },
    [repo],
  );

  const me = () => ref.current!.settings.preferences.currentUserId;
  const log = (s: OpsState, invoiceId: string, payload: HistoryPayload, at = new Date().toISOString()) => {
    s.history.unshift({ ...payload, id: uid("h"), invoiceId, at, userId: s.settings.preferences.currentUserId } as OpsState["history"][number]);
  };
  const addDays = (n: number) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  };

  const api = useMemo<Omit<OpsApi, "state" | "index"> | null>(() => {
    return {
      locale,
      t,
      changeInvoiceStatus: (id, to, note) =>
        commit((s) => {
          const inv = s.invoices.find((i) => i.id === id);
          if (!inv || inv.status === to) return;
          const from = inv.status;
          inv.status = to;
          inv.updatedAt = new Date().toISOString();
          log(s, id, { kind: "status", from, to, note: note?.trim() || undefined });
          if (to === "submitted" && !s.followUps.some((f) => f.invoiceId === id)) {
            s.followUps.push({ invoiceId: id, nextFollowUp: addDays(7), observations: "", pendingAction: "", contacts: [] });
          }
        }),
      createInvoice: (data) =>
        commit((s) => {
          const now = new Date().toISOString();
          const inv: Invoice = { ...data, id: uid("inv"), status: "received", createdAt: now, updatedAt: now };
          s.invoices.unshift(inv);
          s.documents.push({ id: uid("doc"), invoiceId: inv.id, type: "invoice", fileName: `${inv.number}.pdf`, status: "pending", pages: 1, updatedAt: now });
          const required = new Set(s.settings.docRules.filter((r) => r.required && r.docType !== "invoice" && (r.appliesTo === "all" || r.appliesTo === inv.clientId)).map((r) => r.docType));
          required.forEach((type) =>
            s.documents.push({ id: uid("doc"), invoiceId: inv.id, type, fileName: type === "purchaseOrder" ? `${inv.poNumber}.pdf` : `${docPrefix[type]}-${inv.number}.pdf`, status: "missing", pages: 1, updatedAt: now }),
          );
          log(s, inv.id, { kind: "created" }, now);
          return inv;
        }),
      updateInvoice: (id, patch) =>
        commit((s) => {
          const inv = s.invoices.find((i) => i.id === id);
          if (!inv) return;
          const changed = (Object.keys(patch) as (keyof NewInvoice)[]).filter((k) => JSON.stringify(inv[k]) !== JSON.stringify(patch[k]));
          if (!changed.length) return;
          Object.assign(inv, patch);
          inv.updatedAt = new Date().toISOString();
          log(s, id, { kind: "edit", fields: changed });
        }),
      createIncident: (data, markInvoice) =>
        commit((s) => {
          const max = s.incidents.reduce((m, i) => Math.max(m, Number(i.code.replace(/\D/g, "")) || 0), 100);
          const inc: Incident = { ...data, id: uid("inc"), code: `INC-${String(max + 1).padStart(4, "0")}`, createdAt: new Date().toISOString(), status: "open" };
          s.incidents.unshift(inc);
          log(s, data.invoiceId, { kind: "incident", code: inc.code, type: inc.type });
          const inv = s.invoices.find((i) => i.id === data.invoiceId);
          if (inv) {
            inv.updatedAt = inc.createdAt;
            if (markInvoice && inv.status !== "issueDetected") {
              log(s, inv.id, { kind: "status", from: inv.status, to: "issueDetected" });
              inv.status = "issueDetected";
            }
          }
          return inc;
        }),
      updateIncident: (id, patch) =>
        commit((s) => {
          const inc = s.incidents.find((i) => i.id === id);
          if (!inc) return;
          const wasResolved = inc.status === "resolved";
          Object.assign(inc, patch);
          if (!wasResolved && inc.status === "resolved") {
            inc.resolvedAt = new Date().toISOString();
            inc.nextActionDate = undefined;
            log(s, inc.invoiceId, { kind: "incidentResolved", code: inc.code });
          } else if (wasResolved && inc.status !== "resolved") {
            inc.resolvedAt = undefined;
          }
          const inv = s.invoices.find((i) => i.id === inc.invoiceId);
          if (inv) inv.updatedAt = new Date().toISOString();
        }),
      updateDocument: (id, patch) =>
        commit((s) => {
          const doc = s.documents.find((d) => d.id === id);
          if (!doc) return;
          const statusChanged = patch.status && patch.status !== doc.status;
          Object.assign(doc, patch);
          doc.updatedAt = new Date().toISOString();
          if (statusChanged) log(s, doc.invoiceId, { kind: "document", docType: doc.type, to: patch.status as DocStatus });
        }),
      logContact: (invoiceId, input) =>
        commit((s) => {
          const now = new Date().toISOString();
          let f = s.followUps.find((x) => x.invoiceId === invoiceId);
          if (!f) {
            f = { invoiceId, nextFollowUp: input.nextDate, observations: "", pendingAction: "", contacts: [] };
            s.followUps.push(f);
          }
          f.contacts.unshift({ id: uid("cl"), at: now, channel: input.channel, note: input.note.trim(), userId: me() });
          f.lastContact = now;
          f.nextFollowUp = input.nextDate;
          f.observations = input.observations;
          f.pendingAction = input.pendingAction;
          log(s, invoiceId, { kind: "contact", channel: input.channel }, now);
          const inv = s.invoices.find((i) => i.id === invoiceId);
          if (inv) inv.updatedAt = now;
        }),
      updateFollowUp: (invoiceId, patch) =>
        commit((s) => {
          const f = s.followUps.find((x) => x.invoiceId === invoiceId);
          if (f) Object.assign(f, patch);
        }),
      updateSettings: (patch) =>
        commit((s) => {
          s.settings = { ...s.settings, ...patch };
        }),
      addUser: (u) =>
        commit((s) => {
          s.users.push({ ...u, id: uid("u") });
        }),
      updateUser: (id, patch) =>
        commit((s) => {
          const u = s.users.find((x) => x.id === id);
          if (u) Object.assign(u, patch);
        }),
      removeUser: (id) =>
        commit((s) => {
          s.users = s.users.filter((u) => u.id !== id);
        }),
      resetDemo: () => {
        const fresh = repo.reset();
        ref.current = fresh;
        setState(fresh);
        notify(t.app.resetDone, "info");
      },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commit, locale, t, repo, notify]);

  const index = useMemo(() => (state ? buildIndex(state) : null), [state]);

  if (!state || !index || !api) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-sm text-slate-400" role="status">
        <span className="mr-3 h-4 w-4 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" aria-hidden />
        {t.app.loading}
      </div>
    );
  }

  return <Ctx.Provider value={{ ...api, state, index }}>{children}</Ctx.Provider>;
}

export function useOps() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useOps outside OpsProvider");
  return c;
}

export { todayISO };
