import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";
import { deliverLead } from "@/lib/contact-delivery";

/**
 * POST /api/contact
 *
 * Validates the request server-side and, when Resend is configured
 * (see lib/contact-delivery.ts), emails it to ANTEBIC. Nothing is stored.
 * Without configuration it answers `delivered: false` and the UI says so.
 */

const MAX_BODY = 10_000;

// Best-effort rate limit per IP (in memory). On serverless platforms each
// instance has its own memory, so this only slows down bursts; a shared
// store (e.g. Redis/KV) is needed for a strict limit — see docs/PRODUCTION.md.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const type = request.headers.get("content-type") ?? "";
  if (!type.includes("application/json")) return NextResponse.json({ ok: false, error: "unsupported_media_type" }, { status: 415 });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });

  let body: ContactInput & { locale?: string };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot filled → pretend success, do nothing.
  if (body.website) return NextResponse.json({ ok: true, delivered: false }, { status: 202 });

  const errors = validateContact(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const { name, company, email, phone, volume, interest, problem, consent } = body;
  try {
    const { delivered } = await deliverLead({ name, company, email, phone, volume, interest: interest || "consulta", problem, consent }, { locale: body.locale === "en" ? "en" : "es" });
    return NextResponse.json({ ok: true, delivered }, { status: delivered ? 200 : 202 });
  } catch {
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
