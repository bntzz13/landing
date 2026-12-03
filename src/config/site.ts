/**
 * Global site configuration.
 * IMPORTANT: no contact data or social profiles are defined on purpose —
 * they must be added only once they actually exist.
 */
export const siteConfig = {
  name: "ANTEBIC",
  descriptor: "TECHNOLOGY & BUSINESS SYSTEMS",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  /** Prototype mode: shows honest notices (contact form not forwarded, demo data, etc.). */
  prototype: true,
} as const;
