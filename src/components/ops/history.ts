import type { HistoryEvent } from "@/features/ops/domain/types";
import type { OpsDictionary } from "@/i18n/ops";
import { fmt } from "@/features/ops/lib/format";

/** Human, localised description of a history event. */
export function describeEvent(e: HistoryEvent, t: OpsDictionary, fieldLabels?: Record<string, string>) {
  switch (e.kind) {
    case "created":
      return t.history.created;
    case "status":
      return fmt(t.history.status, { from: t.invoiceStatus[e.from], to: t.invoiceStatus[e.to] });
    case "incident":
      return fmt(t.history.incident, { code: e.code, type: t.incidentType[e.type] });
    case "incidentResolved":
      return fmt(t.history.incidentResolved, { code: e.code });
    case "document":
      return fmt(t.history.document, { doc: t.docType[e.docType], status: t.docStatus[e.to] });
    case "contact":
      return fmt(t.history.contact, { channel: t.channel[e.channel] });
    case "edit":
      return fmt(t.history.edit, { fields: e.fields.map((f) => fieldLabels?.[f] ?? f).join(", ") });
  }
}

export const eventDot: Record<HistoryEvent["kind"], string> = {
  created: "bg-slate-400",
  status: "bg-violet-400",
  incident: "bg-amber-400",
  incidentResolved: "bg-teal-400",
  document: "bg-sky-400",
  contact: "bg-teal-400",
  edit: "bg-slate-500",
};
