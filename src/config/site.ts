/**
 * Global site configuration.
 * IMPORTANT: no contact data or social profiles are defined on purpose —
 * they must be added only once they actually exist.
 */
export const siteConfig = {
  name: "ANTEBIC",
  descriptor: "TECHNOLOGY & BUSINESS SYSTEMS",
  /**
   * Public base URL (canonical, sitemap, Open Graph). Priority:
   * NEXT_PUBLIC_SITE_URL → Vercel production domain (set automatically by Vercel) → localhost.
   * Only used in server code.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  /** Prototype mode: shows honest notices (contact form not forwarded, demo data, etc.). */
  prototype: true,
} as const;
