/** Shared by the form, the API route and the tests. No server-only code here. */
export const inquiryTypes = ["quote", "sample", "documents", "private-label", "general"] as const;
export type InquiryType = (typeof inquiryTypes)[number];
export const isInquiryType = (v: unknown): v is InquiryType => inquiryTypes.includes(v as InquiryType);

export const inquiryFields = ["name", "company", "email", "phone", "country", "application", "grade", "organic", "quantity", "unit", "pack", "docs", "sample", "brand", "capacity", "label", "details"] as const;
export type InquiryField = (typeof inquiryFields)[number];
export type Inquiry = { type: InquiryType } & Partial<Record<InquiryField, string>>;
export type InquiryErrors = Partial<Record<"name" | "email" | "country" | "quantity" | "details", true>>;

const limit = (key: string) => (key === "details" || key === "label" ? 4000 : 300);

export function cleanInquiry(raw: Record<string, unknown>): Inquiry {
  const out: Inquiry = { type: isInquiryType(raw.type) ? raw.type : "general" };
  for (const key of inquiryFields) {
    const v = raw[key];
    if (typeof v !== "string" || !v.trim()) continue;
    // Control characters are dropped; line breaks survive only in the long fields.
    const keepBreaks = limit(key) > 300;
    const text = Array.from(v).filter((c) => c >= " " || (keepBreaks && c === "\n")).join("").trim();
    if (text) out[key] = text.slice(0, limit(key));
  }
  return out;
}

export function validateInquiry(i: Inquiry): InquiryErrors {
  const e: InquiryErrors = {};
  if (!i.name) e.name = true;
  if (!i.email || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(i.email)) e.email = true;
  if (i.type !== "general" && !i.country) e.country = true;
  if (i.type === "quote" || i.type === "private-label") {
    const n = Number((i.quantity ?? "").replace(",", "."));
    if (!Number.isFinite(n) || n <= 0) e.quantity = true;
  }
  if (i.type === "general" && !i.details) e.details = true;
  return e;
}

/** Plain-text brief, used for the email body and for the email and WhatsApp fallbacks. */
export function inquiryText(i: Inquiry, labels: Record<InquiryField, string>): string {
  return inquiryFields.filter((k) => i[k] && k !== "unit").map((k) => {
    const value = k === "quantity" && i.unit ? `${i.quantity} ${i.unit}` : i[k];
    return `${labels[k]}: ${value}`;
  }).join("\n");
}
