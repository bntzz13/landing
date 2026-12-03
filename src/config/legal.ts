/**
 * Website owner details for the legal notice (Aviso legal, LSSI-CE art. 10).
 *
 * Leave as `null` until the real data exists: while it is null the legal notice
 * page is NOT generated, linked or listed in the sitemap. Never put sample data
 * here — whatever is set is published as-is.
 *
 * Example (fill with REAL data):
 * export const legalOwner: LegalOwner | null = {
 *   kind: "company",                       // "person" for a sole trader (autónomo)
 *   name: "Antebic Soluciones S.L.",
 *   taxId: "B00000000",
 *   address: "Calle …, 00000 Ciudad (Provincia)",
 *   email: "contacto@…",
 *   phone: "+34 …",                         // optional
 *   registry: "Registro Mercantil de …, tomo …, folio …, hoja …", // companies only
 * };
 */
export type LegalOwner = {
  kind: "person" | "company";
  name: string;
  taxId: string;
  address: string;
  email: string;
  phone?: string;
  registry?: string;
};

export const legalOwner: LegalOwner | null = null;
