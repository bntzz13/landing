/**
 * ANTEBIC Operations — domain model.
 * These types are the contract between the UI and any data source
 * (today: local demo repository; tomorrow: an authenticated API).
 */

/** Text that can be stored bilingual (seed data) or as typed by the user (plain string). */
export type LText = string | { es: string; en: string };

export const invoiceStatuses = ["received", "inReview", "docsPending", "issueDetected", "submitted", "accepted", "rejected", "closed"] as const;
export type InvoiceStatus = (typeof invoiceStatuses)[number];

export const docTypes = ["invoice", "purchaseOrder", "workReport", "deliveryNote", "receipt"] as const;
export type DocType = (typeof docTypes)[number];

export const docStatuses = ["missing", "pending", "validated"] as const;
export type DocStatus = (typeof docStatuses)[number];

export const incidentTypes = ["wrongPO", "missingDoc", "unsignedReport", "amountMismatch", "taxData", "portalRejection", "duplicate", "other"] as const;
export type IncidentType = (typeof incidentTypes)[number];

export const priorities = ["low", "medium", "high", "critical"] as const;
export type Priority = (typeof priorities)[number];

export const incidentStatuses = ["open", "inProgress", "waitingClient", "resolved"] as const;
export type IncidentStatus = (typeof incidentStatuses)[number];

export const contactChannels = ["email", "phone", "portal"] as const;
export type ContactChannel = (typeof contactChannels)[number];

export const roles = ["admin", "operator", "viewer"] as const;
export type Role = (typeof roles)[number];

export interface Client {
  id: string;
  name: string;
  sector: "energy" | "industry" | "food" | "chemicals" | "infrastructure" | "retail" | "health" | "automotive";
  channel: ContactChannel;
  /** Days the client usually takes to accept a submitted invoice (fictitious). */
  acceptanceDays: number;
}

export interface Invoice {
  id: string;
  number: string;
  clientId: string;
  issueDate: string; // ISO date
  /** Administrative deadline (e.g. submission / acceptance window). */
  dueDate: string;
  amount: number; // EUR, VAT excluded
  poNumber: string;
  description: LText;
  status: InvoiceStatus;
  createdAt: string; // ISO datetime
  updatedAt: string;
}

export interface DocumentRec {
  id: string;
  invoiceId: string;
  type: DocType;
  fileName: string;
  status: DocStatus;
  pages: number;
  updatedAt: string;
}

export interface Incident {
  id: string;
  code: string;
  invoiceId: string;
  type: IncidentType;
  description: LText;
  priority: Priority;
  ownerId: string;
  createdAt: string;
  status: IncidentStatus;
  nextAction: LText;
  nextActionDate?: string;
  resolvedAt?: string;
}

export interface ContactLog {
  id: string;
  at: string;
  channel: ContactChannel;
  note: LText;
  userId: string;
}

export interface FollowUp {
  invoiceId: string;
  lastContact?: string;
  nextFollowUp: string;
  observations: LText;
  pendingAction: LText;
  contacts: ContactLog[];
}

export type HistoryPayload =
  | { kind: "created" }
  | { kind: "status"; from: InvoiceStatus; to: InvoiceStatus; note?: LText }
  | { kind: "incident"; code: string; type: IncidentType }
  | { kind: "incidentResolved"; code: string }
  | { kind: "document"; docType: DocType; to: DocStatus }
  | { kind: "contact"; channel: ContactChannel }
  | { kind: "edit"; fields: string[] };

export type HistoryEvent = HistoryPayload & { id: string; invoiceId: string; at: string; userId: string };

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
}

export interface DocRule {
  id: string;
  docType: DocType;
  required: boolean;
  /** "all" or a client id */
  appliesTo: string;
}

export interface Settings {
  company: { name: string; taxId: string; address: string; sector: CompanySector; contactEmail: string };
  docRules: DocRule[];
  /** Target days per status, used to flag invoices stuck too long. */
  statusTargets: Record<InvoiceStatus, number>;
  preferences: { density: "comfortable" | "compact"; pageSize: number; toastSeconds: number; currentUserId: string };
}

export interface OpsState {
  schemaVersion: number;
  seededAt: string;
  clients: Client[];
  invoices: Invoice[];
  documents: DocumentRec[];
  incidents: Incident[];
  followUps: FollowUp[];
  history: HistoryEvent[];
  users: User[];
  settings: Settings;
}

export const companySectors = ["industrialMaintenance", "electrical", "refrigeration", "technicalServices"] as const;
export type CompanySector = (typeof companySectors)[number];
