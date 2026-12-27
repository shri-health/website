"use server";

import { headers } from "next/headers";
import { site } from "@/config/site";
import { enquirySchema, type EnquiryField, type EnquiryInput, type EnquiryState } from "@/lib/enquiry";

/**
 * Handles the enquiry form. Validates on the server (never trust the client),
 * drops bots via a honeypot and a simple rate limit, then emails the team.
 *
 * Email: set RESEND_API_KEY and ENQUIRY_TO_EMAIL (and optionally
 * ENQUIRY_FROM_EMAIL) in the environment. Without them, enquiries are logged
 * to the server console so local development still works.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Per-instance memory. Good enough to stop casual abuse; use a shared store (e.g. Redis) if traffic grows.
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;

  // Honeypot: real people never see or fill this field.
  if (raw.company) return { status: "success", name: "there", phone: "" };

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<EnquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as EnquiryField;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted details.", fieldErrors, values: raw };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      message: `We have received several requests from you already. Please call us on ${site.contact.phoneDisplay}.`,
      fieldErrors: {},
      values: raw,
    };
  }

  try {
    await notifyTeam(parsed.data);
  } catch (err) {
    console.error("[enquiry] notification failed", err);
    return {
      status: "error",
      message: `Your request could not be sent. Please try again, or call us on ${site.contact.phoneDisplay}.`,
      fieldErrors: {},
      values: raw,
    };
  }

  return { status: "success", name: parsed.data.name.split(" ")[0], phone: parsed.data.phone };
}

async function notifyTeam(e: EnquiryInput) {
  const lines = [
    `Name: ${e.name}`,
    `Mobile: +91 ${e.phone}`,
    `City or area: ${e.city || "Not given"}`,
    `Care is for: ${e.forWhom}`,
    `Best time to call: ${e.callTime}`,
    `Page: ${e.source}`,
    "",
    e.message || "(No message)",
  ];
  const text = lines.join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) {
    console.info(`[enquiry] email not configured, logging instead:\n${text}`);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL ?? `${site.name} website <onboarding@resend.dev>`,
      to: to.split(",").map((s) => s.trim()),
      subject: `New enquiry: ${e.name} (${e.forWhom})`,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
}
