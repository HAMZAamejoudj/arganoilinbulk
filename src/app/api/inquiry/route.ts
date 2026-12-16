import { NextResponse, type NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { business } from "@/data/business";
import { cleanInquiry, inquiryFields, inquiryText, validateInquiry, type InquiryField } from "@/lib/inquiry";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Best-effort, per server instance. Put a platform rate limit in front for production traffic. */
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const reply = (status: number, code: string, extra = {}) => NextResponse.json({ ok: status === 200, code, ...extra }, { status });

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return reply(403, "forbidden");
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return reply(413, "too-large");

  let raw: Record<string, unknown>;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    raw = body as Record<string, unknown>;
  } catch {
    return reply(400, "invalid");
  }
  const inquiry = cleanInquiry(raw);
  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length) return reply(422, "invalid", { errors });

  // Hidden field filled in, or sent faster than a person can type: refused, and never reported as sent.
  if (raw.website || (typeof raw.elapsed === "number" && raw.elapsed < 2500)) return reply(400, "rejected");

  const { SMTP_HOST, SMTP_USER, SMTP_PASS, INQUIRY_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !INQUIRY_FROM) return reply(503, "unconfigured");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return reply(429, "limited");

  const port = Number(process.env.SMTP_PORT || 587);
  const labels = Object.fromEntries(inquiryFields.map((f) => [f, f])) as Record<InquiryField, string>;
  try {
    const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
    await transport.sendMail({
      from: INQUIRY_FROM,
      to: process.env.INQUIRY_TO || business.email,
      replyTo: inquiry.email,
      subject: `[${business.site}] ${inquiry.type}: ${inquiry.company || inquiry.name}`,
      text: inquiryText(inquiry, labels),
    });
  } catch (error) {
    console.error("Inquiry email failed:", error instanceof Error ? error.message : "unknown error");
    return reply(502, "failed");
  }
  return reply(200, "sent");
}
