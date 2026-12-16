import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanInquiry, inquiryFields, inquiryText, validateInquiry, type InquiryField } from "../src/lib/inquiry.ts";

const base = { type: "quote", name: "Amina", email: "amina@example.com", country: "Spain", quantity: "105.3", unit: "L" };

test("a complete quote request is valid", () => assert.deepEqual(validateInquiry(cleanInquiry(base)), {}));

test("missing and malformed fields are reported", () => {
  assert.deepEqual(validateInquiry(cleanInquiry({ type: "quote" })), { name: true, email: true, country: true, quantity: true });
  assert.deepEqual(validateInquiry(cleanInquiry({ ...base, email: "amina@" })), { email: true });
  assert.deepEqual(validateInquiry(cleanInquiry({ ...base, quantity: "0" })), { quantity: true });
  assert.deepEqual(validateInquiry(cleanInquiry({ ...base, quantity: "12,5" })), {});
  assert.deepEqual(validateInquiry(cleanInquiry({ type: "general", name: "A", email: "a@b.co" })), { details: true });
});

test("samples and documents do not need a quantity", () => {
  for (const type of ["sample", "documents"]) assert.deepEqual(validateInquiry(cleanInquiry({ ...base, type, quantity: "" })), {});
});

test("header injection and unknown keys are stripped", () => {
  const i = cleanInquiry({ ...base, name: "A\r\nBcc: x@y.z", admin: "1", type: "nope" });
  assert.equal(i.name, "ABcc: x@y.z");
  assert.equal(i.type, "general");
  assert.ok(!("admin" in i));
});

test("the plain-text brief joins quantity and unit", () => {
  const labels = Object.fromEntries(inquiryFields.map((f) => [f, f])) as Record<InquiryField, string>;
  assert.match(inquiryText(cleanInquiry(base), labels), /quantity: 105.3 L/);
});
