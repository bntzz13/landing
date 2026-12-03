/**
 * Contact request validation — shared by the browser form and the API route.
 * Returns error *codes*, never translated text, so each side can localise.
 */
export const volumeOptions = ["lt50", "50-200", "200-500", "gt500"] as const;
export type Volume = (typeof volumeOptions)[number];
export const interestOptions = ["consulta", "piloto", "demo"] as const;
export type Interest = (typeof interestOptions)[number];

/**
 * Version of the privacy text the visitor accepted. Bump it whenever the
 * privacy page changes so each request records which wording was accepted.
 */
export const PRIVACY_VERSION = "2026-12";

export interface ContactInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  volume: string;
  /** Optional: what the visitor is interested in (general query, pilot, demo). */
  interest?: string;
  problem: string;
  consent: boolean;
  /** Honeypot: must stay empty (bots tend to fill every field). */
  website?: string;
}

export type ContactErrorCode = "required" | "email" | "phone" | "minProblem" | "maxLength" | "consent";
export type ContactErrors = Partial<Record<keyof ContactInput, ContactErrorCode>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s().-]{7,20}$/;

export function validateContact(input: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  const t = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  if (!t(input.name)) e.name = "required";
  else if (t(input.name).length > 120) e.name = "maxLength";
  if (!t(input.company)) e.company = "required";
  else if (t(input.company).length > 160) e.company = "maxLength";
  if (!t(input.email)) e.email = "required";
  else if (!EMAIL.test(t(input.email)) || t(input.email).length > 200) e.email = "email";
  if (t(input.phone) && !PHONE.test(t(input.phone))) e.phone = "phone";
  if (!volumeOptions.includes(t(input.volume) as Volume)) e.volume = "required";
  if (t(input.interest) && !interestOptions.includes(t(input.interest) as Interest)) e.interest = "required";
  if (!t(input.problem)) e.problem = "required";
  else if (t(input.problem).length < 20) e.problem = "minProblem";
  else if (t(input.problem).length > 3000) e.problem = "maxLength";
  if (input.consent !== true) e.consent = "consent";
  return e;
}
