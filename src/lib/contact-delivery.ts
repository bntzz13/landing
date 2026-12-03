import "server-only";
import { PRIVACY_VERSION, type ContactInput } from "@/lib/contact";

/**
 * Contact delivery via Resend (https://resend.com) — server only.
 *
 * Configuration (server environment variables, never NEXT_PUBLIC_*):
 *   RESEND_API_KEY      API key from Resend
 *   CONTACT_TO_EMAIL    inbox that receives the requests (comma-separated for several)
 *   CONTACT_FROM_EMAIL  sender on a domain verified in Resend, e.g. "ANTEBIC <web@antebic.com>"
 *
 * If any of them is missing, delivery is disabled and the site keeps its honest
 * "not connected" notices. Nothing is stored by this site.
 */
export type Lead = Omit<ContactInput, "website">;

const volumeLabel: Record<string, string> = {
  lt50: "Menos de 50",
  "50-200": "50 – 200",
  "200-500": "200 – 500",
  gt500: "Más de 500",
};

const interestLabel: Record<string, string> = {
  consulta: "Consulta general",
  piloto: "Piloto de servicio",
  demo: "Demostración guiada del panel",
};

function config() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  return apiKey && to.length && from ? { apiKey, to, from } : null;
}

export function isContactDeliveryConfigured() {
  return config() !== null;
}

const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim();
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function deliverLead(lead: Lead, meta: { locale: string }): Promise<{ delivered: boolean }> {
  const cfg = config();
  if (!cfg) return { delivered: false };

  const rows: [string, string][] = [
    ["Nombre", oneLine(lead.name)],
    ["Empresa", oneLine(lead.company)],
    ["Correo", oneLine(lead.email)],
    ["Teléfono", oneLine(lead.phone) || "—"],
    ["Facturas al mes", volumeLabel[lead.volume] ?? lead.volume],
    ["Le interesa", interestLabel[lead.interest ?? "consulta"] ?? "Consulta general"],
    ["Idioma de la web", meta.locale === "en" ? "Inglés" : "Español"],
    ["Consentimiento", `Aceptado el ${new Date().toISOString()} (texto de privacidad v${PRIVACY_VERSION})`],
  ];
  const problem = lead.problem.trim();
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProblema principal:\n${problem}\n\n— Enviado desde el formulario de contacto de la web de ANTEBIC.`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
<h2 style="margin:0 0 16px">Nueva solicitud de consulta</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#555">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`).join("")}</table>
<h3 style="margin:20px 0 8px">Problema principal</h3>
<p style="white-space:pre-wrap;margin:0">${esc(problem)}</p>
<p style="color:#888;font-size:12px;margin-top:24px">Enviado desde el formulario de contacto de la web de ANTEBIC.</p>
</div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: cfg.from,
      to: cfg.to,
      reply_to: oneLine(lead.email),
      subject: `Nueva consulta web: ${oneLine(lead.company).slice(0, 80)}`,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!res.ok) {
    // Log status only: never the API key or the visitor's personal data.
    console.error(`[contact] Resend responded ${res.status}`);
    throw new Error("delivery_failed");
  }
  return { delivered: true };
}
