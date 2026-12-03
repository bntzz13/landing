/**
 * Fictitious demo dataset for ANTEBIC Operations.
 *
 * EVERYTHING HERE IS INVENTED: companies, people, amounts, order numbers.
 * Company names are made up for the demo; any resemblance to real entities is
 * unintended. Emails use the reserved example.com domain.
 *
 * Generation is deterministic (seeded PRNG) and relative to the moment the
 * demo is first opened, so dates always look current.
 */
import type {
  Client, ContactChannel, ContactLog, DocStatus, DocType, DocumentRec, FollowUp, HistoryEvent, Incident,
  IncidentStatus, IncidentType, Invoice, InvoiceStatus, LText, OpsState, Priority, Settings, User,
} from "../domain/types";

export const SCHEMA_VERSION = 1;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAY = 86_400_000;

export const demoUsers: User[] = [
  { id: "u1", name: "Laura Méndez", email: "laura.mendez@example.com", role: "admin", active: true },
  { id: "u2", name: "Daniel Ortega", email: "daniel.ortega@example.com", role: "operator", active: true },
  { id: "u3", name: "Sara Vidal", email: "sara.vidal@example.com", role: "operator", active: true },
  { id: "u4", name: "Marc Font", email: "marc.font@example.com", role: "viewer", active: true },
  { id: "u5", name: "Irene Castro", email: "irene.castro@example.com", role: "operator", active: false },
];

export const demoClients: Client[] = [
  { id: "c1", name: "Meridia Energía", sector: "energy", channel: "portal", acceptanceDays: 30 },
  { id: "c2", name: "Norvalia Industrial", sector: "industry", channel: "portal", acceptanceDays: 45 },
  { id: "c3", name: "Termalis Alimentación", sector: "food", channel: "email", acceptanceDays: 20 },
  { id: "c4", name: "Ondara Química", sector: "chemicals", channel: "portal", acceptanceDays: 35 },
  { id: "c5", name: "Castelia Infraestructuras", sector: "infrastructure", channel: "email", acceptanceDays: 40 },
  { id: "c6", name: "Brisca Distribución", sector: "retail", channel: "portal", acceptanceDays: 25 },
  { id: "c7", name: "Aldaria Hospitales", sector: "health", channel: "email", acceptanceDays: 30 },
  { id: "c8", name: "Velto Automoción", sector: "automotive", channel: "portal", acceptanceDays: 30 },
];

const jobs: { es: string; en: string }[] = [
  { es: "Mantenimiento preventivo trimestral de centros de transformación", en: "Quarterly preventive maintenance of transformer substations" },
  { es: "Revisión y recarga de equipos de frío industrial", en: "Inspection and recharge of industrial refrigeration units" },
  { es: "Sustitución de cuadro eléctrico secundario", en: "Replacement of secondary electrical switchboard" },
  { es: "Mantenimiento correctivo de compresores de cámara frigorífica", en: "Corrective maintenance of cold room compressors" },
  { es: "Inspección termográfica de instalaciones de baja tensión", en: "Thermographic inspection of low-voltage installations" },
  { es: "Mantenimiento de sistemas de climatización de nave", en: "Maintenance of warehouse HVAC systems" },
  { es: "Reparación de línea de alumbrado exterior", en: "Repair of outdoor lighting circuit" },
  { es: "Servicio técnico de urgencia en planta de producción", en: "Emergency technical service at production plant" },
  { es: "Calibración de sensores de temperatura en almacén", en: "Calibration of temperature sensors in warehouse" },
  { es: "Mantenimiento de grupos electrógenos", en: "Generator set maintenance" },
  { es: "Adecuación de instalación eléctrica a normativa", en: "Electrical installation compliance upgrade" },
  { es: "Revisión anual de baterías de condensadores", en: "Annual inspection of capacitor banks" },
];

const incidentText: Record<IncidentType, { d: LText; a: LText }> = {
  wrongPO: {
    d: { es: "El número de pedido de la factura no coincide con el pedido abierto en el portal del cliente.", en: "The PO number on the invoice does not match the open order in the client portal." },
    a: { es: "Solicitar al comprador confirmación del número de pedido correcto.", en: "Ask the buyer to confirm the correct PO number." },
  },
  missingDoc: {
    d: { es: "Falta el albarán de entrega asociado al trabajo facturado.", en: "The delivery note for the invoiced work is missing." },
    a: { es: "Pedir el albarán al jefe de obra y adjuntarlo al expediente.", en: "Request the delivery note from the site manager and attach it to the file." },
  },
  unsignedReport: {
    d: { es: "El parte de trabajo no incluye la firma del responsable del cliente.", en: "The work report lacks the client representative's signature." },
    a: { es: "Coordinar con el técnico la firma del parte en la próxima visita.", en: "Arrange with the technician to get the report signed at the next visit." },
  },
  amountMismatch: {
    d: { es: "El importe facturado difiere del importe aprobado en el pedido.", en: "The invoiced amount differs from the amount approved in the PO." },
    a: { es: "Revisar con administración si procede emitir factura rectificativa.", en: "Review with accounting whether a corrective invoice is needed." },
  },
  taxData: {
    d: { es: "Los datos fiscales del destinatario no corresponden al centro indicado.", en: "The recipient's tax details do not match the specified site." },
    a: { es: "Confirmar la razón social y el centro de coste correctos.", en: "Confirm the correct legal entity and cost centre." },
  },
  portalRejection: {
    d: { es: "El portal del cliente ha rechazado la factura por formato de archivo.", en: "The client portal rejected the invoice due to file format." },
    a: { es: "Regenerar el documento en el formato exigido y volver a presentar.", en: "Regenerate the document in the required format and resubmit." },
  },
  duplicate: {
    d: { es: "El cliente indica que la factura podría estar duplicada.", en: "The client indicates the invoice may be a duplicate." },
    a: { es: "Comprobar el registro de facturas emitidas y responder al cliente.", en: "Check the issued invoice register and reply to the client." },
  },
  other: {
    d: { es: "Consulta administrativa pendiente de aclarar con el cliente.", en: "Administrative query pending clarification with the client." },
    a: { es: "Llamar al departamento de cuentas a pagar.", en: "Call the accounts payable department." },
  },
};

const followNotes: { obs: LText; act: LText }[] = [
  {
    obs: { es: "Factura en circuito de aprobación interna del cliente.", en: "Invoice is in the client’s internal approval workflow." },
    act: { es: "Confirmar aprobación con el responsable de compras.", en: "Confirm approval with the purchasing manager." },
  },
  {
    obs: { es: "El portal muestra la factura como recibida, sin validar.", en: "Portal shows the invoice as received, not yet validated." },
    act: { es: "Revisar estado en el portal y escalar si no avanza.", en: "Check portal status and escalate if it does not progress." },
  },
  {
    obs: { es: "Interlocutor de cuentas a pagar de vacaciones hasta la próxima semana.", en: "Accounts payable contact on leave until next week." },
    act: { es: "Contactar con el suplente indicado por el cliente.", en: "Contact the substitute indicated by the client." },
  },
  {
    obs: { es: "Pendiente de conformidad técnica del jefe de mantenimiento.", en: "Awaiting technical sign-off from the maintenance manager." },
    act: { es: "Enviar recordatorio con el parte firmado adjunto.", en: "Send reminder with the signed work report attached." },
  },
];

const contactNotes: Record<ContactChannel, LText> = {
  email: { es: "Correo de seguimiento enviado al departamento de cuentas a pagar.", en: "Follow-up email sent to accounts payable." },
  phone: { es: "Llamada al responsable de compras. Indica que se revisará esta semana.", en: "Call with the purchasing manager. Will be reviewed this week." },
  portal: { es: "Consulta de estado realizada en el portal de proveedores.", en: "Status checked in the supplier portal." },
};

/** Status path an invoice follows to reach its current status. */
const paths: Record<InvoiceStatus, InvoiceStatus[]> = {
  received: ["received"],
  inReview: ["received", "inReview"],
  docsPending: ["received", "inReview", "docsPending"],
  issueDetected: ["received", "inReview", "issueDetected"],
  submitted: ["received", "inReview", "submitted"],
  accepted: ["received", "inReview", "submitted", "accepted"],
  rejected: ["received", "inReview", "submitted", "rejected"],
  closed: ["received", "inReview", "submitted", "accepted", "closed"],
};

export const defaultSettings: Settings = {
  company: {
    name: "Instalaciones Demo Norte S.L.",
    taxId: "DEMO-000000",
    address: "Calle Ejemplo 1, 00000 Ciudad Demo",
    sector: "industrialMaintenance",
    contactEmail: "administracion@example.com",
  },
  docRules: [
    { id: "r1", docType: "invoice", required: true, appliesTo: "all" },
    { id: "r2", docType: "purchaseOrder", required: true, appliesTo: "all" },
    { id: "r3", docType: "workReport", required: true, appliesTo: "all" },
    { id: "r4", docType: "deliveryNote", required: true, appliesTo: "c2" },
    { id: "r5", docType: "receipt", required: false, appliesTo: "all" },
  ],
  statusTargets: { received: 2, inReview: 3, docsPending: 5, issueDetected: 4, submitted: 30, accepted: 15, rejected: 3, closed: 0 },
  preferences: { density: "comfortable", pageSize: 15, toastSeconds: 4, currentUserId: "u1" },
};

export function createSeed(now = new Date()): OpsState {
  const rnd = mulberry32(20260412);
  const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rnd() * arr.length)];
  const int = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
  const nowMs = now.getTime();
  const iso = (ms: number) => new Date(ms).toISOString();
  const isoDate = (ms: number) => new Date(ms).toISOString().slice(0, 10);
  const workHour = (ms: number) => {
    const d = new Date(ms);
    d.setHours(int(8, 18), int(0, 59), 0, 0);
    return d.getTime();
  };
  const clamp = (ms: number) => Math.min(ms, nowMs - int(2, 30) * 3_600_000);

  const invoices: Invoice[] = [];
  const documents: DocumentRec[] = [];
  const incidents: Incident[] = [];
  const followUps: FollowUp[] = [];
  const history: HistoryEvent[] = [];
  let hid = 0;
  let incSeq = 0;
  let docSeq = 0;
  const operators = ["u1", "u2", "u3"];

  const COUNT = 72;
  // dates spread over the last ~200 days, ascending
  const ages = Array.from({ length: COUNT }, () => 1 + Math.floor(200 * Math.pow(rnd(), 1.75))).sort((a, b) => b - a);
  const seqByYear: Record<number, number> = {};

  ages.forEach((age, i) => {
    const issueMs = workHour(nowMs - age * DAY);
    const year = new Date(issueMs).getFullYear();
    seqByYear[year] = (seqByYear[year] ?? 300) + int(1, 4);
    const client = pick(demoClients);

    // status depends on age
    let status: InvoiceStatus;
    const r = rnd();
    if (age > 90) status = r < 0.55 ? "closed" : r < 0.88 ? "accepted" : r < 0.95 ? "rejected" : "submitted";
    else if (age > 45) status = r < 0.25 ? "closed" : r < 0.6 ? "accepted" : r < 0.8 ? "submitted" : r < 0.9 ? "rejected" : "issueDetected";
    else if (age > 15) status = r < 0.15 ? "accepted" : r < 0.55 ? "submitted" : r < 0.72 ? "issueDetected" : r < 0.88 ? "docsPending" : r < 0.94 ? "rejected" : "inReview";
    else status = r < 0.24 ? "received" : r < 0.48 ? "inReview" : r < 0.62 ? "docsPending" : r < 0.76 ? "issueDetected" : "submitted";

    const id = `inv-${i + 1}`;
    const amount = Math.round(Math.exp(6.2 + rnd() * 4.2) * 100) / 100;
    const inv: Invoice = {
      id,
      number: `FV-${year}-${String(seqByYear[year]).padStart(4, "0")}`,
      clientId: client.id,
      issueDate: isoDate(issueMs),
      dueDate: isoDate(issueMs + (client.acceptanceDays + int(0, 15)) * DAY),
      amount,
      poNumber: `PO-45${String(int(10000000, 99999999))}`,
      description: pick(jobs),
      status,
      createdAt: iso(issueMs),
      updatedAt: iso(issueMs),
    };

    // ---- status history: transitions spread across the invoice lifetime
    const path = paths[status];
    const span = Math.max(DAY, nowMs - issueMs - 2 * 3_600_000);
    const terminal = ["closed", "accepted", "rejected"].includes(status);
    const endFrac = terminal ? 0.35 + rnd() * 0.5 : 0.55 + rnd() * 0.43;
    let t = issueMs;
    history.push({ id: `h${++hid}`, invoiceId: id, at: iso(t), userId: pick(operators), kind: "created" });
    for (let s = 1; s < path.length; s++) {
      const target = issueMs + span * endFrac * (s / (path.length - 1)) * (0.8 + rnd() * 0.2);
      t = clamp(Math.max(t + 3_600_000, target));
      history.push({ id: `h${++hid}`, invoiceId: id, at: iso(t), userId: pick(operators), kind: "status", from: path[s - 1], to: path[s] });
    }
    inv.updatedAt = iso(t);

    // ---- documents
    const done = ["submitted", "accepted", "closed", "rejected"].includes(status);
    const docPlan: DocType[] = ["invoice", "purchaseOrder", "workReport"];
    if (client.id === "c2" || rnd() < 0.45) docPlan.push("deliveryNote");
    if (rnd() < 0.3) docPlan.push("workReport");
    if (rnd() < 0.35) docPlan.push("receipt");
    const missingIdx = status === "docsPending" ? int(1, docPlan.length - 1) : -1;
    docPlan.forEach((type, k) => {
      let ds: DocStatus;
      if (done) ds = "validated";
      else if (k === missingIdx) ds = "missing";
      else if (status === "received") ds = rnd() < 0.7 ? "pending" : "missing";
      else if (status === "inReview") ds = rnd() < 0.5 ? "pending" : "validated";
      else ds = rnd() < 0.75 ? "validated" : "pending";
      if (type === "invoice" && ds === "missing") ds = "pending";
      const prefix = { invoice: inv.number, purchaseOrder: inv.poNumber, workReport: `PT-${String(int(100, 999))}`, deliveryNote: `ALB-${String(int(1000, 9999))}`, receipt: `JUS-${String(int(100, 999))}` }[type];
      const dms = clamp(issueMs + int(0, 3) * DAY);
      documents.push({ id: `doc-${++docSeq}`, invoiceId: id, type, fileName: `${prefix}.pdf`, status: ds, pages: type === "workReport" ? int(1, 3) : 1, updatedAt: iso(dms) });
      if (ds === "validated" && rnd() < 0.5) history.push({ id: `h${++hid}`, invoiceId: id, at: iso(dms), userId: pick(operators), kind: "document", docType: type, to: "validated" });
    });

    // ---- incidents
    const makeIncident = (st: IncidentStatus, createdMs: number, resolvedMs?: number) => {
      const type: IncidentType =
        status === "docsPending" ? pick(["missingDoc", "unsignedReport"] as const) : status === "rejected" ? pick(["wrongPO", "amountMismatch", "portalRejection", "taxData"] as const) : pick(["wrongPO", "missingDoc", "unsignedReport", "amountMismatch", "taxData", "portalRejection", "duplicate", "other"] as const);
      const priority: Priority = pick(["low", "medium", "medium", "high", "high", "critical"] as const);
      const code = `INC-${String(++incSeq + 100).padStart(4, "0")}`;
      const inc: Incident = {
        id: `inc-${incSeq}`,
        code,
        invoiceId: id,
        type,
        description: incidentText[type].d,
        priority,
        ownerId: pick(operators),
        createdAt: iso(createdMs),
        status: st,
        nextAction: incidentText[type].a,
        nextActionDate: st === "resolved" ? undefined : isoDate(nowMs + int(-3, 7) * DAY),
        resolvedAt: resolvedMs ? iso(resolvedMs) : undefined,
      };
      incidents.push(inc);
      history.push({ id: `h${++hid}`, invoiceId: id, at: inc.createdAt, userId: inc.ownerId, kind: "incident", code, type });
      if (resolvedMs) history.push({ id: `h${++hid}`, invoiceId: id, at: iso(resolvedMs), userId: inc.ownerId, kind: "incidentResolved", code });
    };
    if (status === "issueDetected" || status === "rejected" || (status === "docsPending" && rnd() < 0.6)) {
      makeIncident(pick(["open", "open", "inProgress", "waitingClient"] as const), clamp(issueMs + int(1, 4) * DAY));
    }
    if ((status === "accepted" || status === "closed") && rnd() < 0.4) {
      const c = issueMs + int(1, 5) * DAY;
      makeIncident("resolved", c, clamp(c + int(1, 12) * DAY + int(1, 8) * 3_600_000));
    }

    // ---- follow-up for invoices pending acceptance
    if (status === "submitted") {
      const contacts: ContactLog[] = [];
      const n = int(0, 3);
      let cms = issueMs + 7 * DAY;
      for (let k = 0; k < n; k++) {
        cms = Math.min(cms + int(4, 12) * DAY, nowMs - int(6, 60) * 3_600_000);
        const ch = pick(["email", "phone", "portal"] as const);
        contacts.push({ id: `cl-${id}-${k}`, at: iso(workHour(cms)), channel: ch, note: contactNotes[ch], userId: pick(operators) });
        history.push({ id: `h${++hid}`, invoiceId: id, at: iso(cms), userId: contacts[k].userId, kind: "contact", channel: ch });
      }
      const fn = pick(followNotes);
      followUps.push({
        invoiceId: id,
        lastContact: contacts.length ? contacts[contacts.length - 1].at : undefined,
        nextFollowUp: isoDate(nowMs + int(-4, 10) * DAY),
        observations: fn.obs,
        pendingAction: fn.act,
        contacts: contacts.reverse(),
      });
    }

    invoices.push(inv);
  });

  return {
    schemaVersion: SCHEMA_VERSION,
    seededAt: now.toISOString(),
    clients: demoClients,
    invoices: invoices.reverse(),
    documents,
    incidents: incidents.reverse(),
    followUps,
    history: history.sort((a, b) => b.at.localeCompare(a.at)),
    users: demoUsers,
    settings: defaultSettings,
  };
}
