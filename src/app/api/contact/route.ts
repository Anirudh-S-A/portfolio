import { NextResponse } from "next/server";
import { sanitiseContactInput, validateContact, type ContactResponse } from "@/lib/contact";
import { createRateLimiter } from "@/lib/rate-limit";
import { profile } from "@/data/profile";

/**
 * Contact form endpoint.
 *
 * Pipeline: JSON parse → honeypot trap → shared validation → in-memory
 * rate limit → delivery.
 *
 * Delivery is configuration-driven (no vendor lock-in, no secrets in
 * code): set CONTACT_WEBHOOK_URL to any HTTPS endpoint that accepts a
 * JSON POST (form service, email relay, your own function). Without it,
 * submissions are validated and accepted with `delivered: false` so the
 * UI can tell the visitor honestly. Optional server-only GITHUB_TOKEN /
 * CONTACT_TO_EMAIL are documented in .env.example.
 */
export const runtime = "nodejs";

const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function json(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, errors: {}, formError: "The request body wasn't valid JSON." }, 400);
  }

  const input = sanitiseContactInput(raw);

  // Honeypot: silently accept-and-drop anything that filled the trap.
  if (input.website) {
    return json({ ok: true, delivered: false }, 200);
  }

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, errors }, 422);
  }

  const key = clientKey(request);
  if (!limiter.hasBudget(key)) {
    return json(
      {
        ok: false,
        errors: {},
        formError: `Too many messages from this network — please wait a few minutes, or email ${profile.email} directly.`,
      },
      429,
    );
  }
  limiter.consume(key);

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return json({ ok: true, delivered: false }, 200);
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
        to: process.env.CONTACT_TO_EMAIL || profile.email,
        source: "portfolio-contact-form",
        sentAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`delivery endpoint responded ${response.status}`);
    return json({ ok: true, delivered: true }, 200);
  } catch {
    return json(
      {
        ok: false,
        errors: {},
        formError: `The message couldn't be delivered just now. Please email ${profile.email} directly.`,
      },
      502,
    );
  }
}
