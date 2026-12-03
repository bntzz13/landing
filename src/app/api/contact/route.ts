import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";

/**
 * POST /api/contact
 *
 * PROTOTYPE: validates the request server-side and returns 202.
 * It does NOT send email and does NOT store anything. To go to production,
 * implement `deliverLead()` (e.g. transactional email or CRM) using
 * server-only environment variables — see docs/PRODUCTION.md.
 */
async function deliverLead(_lead: Omit<ContactInput, "website">): Promise<void> {
  // Intentionally not connected. No simulated integration.
}

const MAX_BODY = 10_000;

export async function POST(request: Request) {
  const type = request.headers.get("content-type") ?? "";
  if (!type.includes("application/json")) return NextResponse.json({ ok: false, error: "unsupported_media_type" }, { status: 415 });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 });

  let body: ContactInput;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot filled → pretend success, do nothing.
  if (body.website) return NextResponse.json({ ok: true, delivered: false }, { status: 202 });

  const errors = validateContact(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const { website: _hp, ...lead } = body;
  await deliverLead(lead);
  return NextResponse.json({ ok: true, delivered: false }, { status: 202 });
}
