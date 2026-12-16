"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Ui } from "@/content";
import { business } from "@/data/business";
import { grades as gradeIds, packs } from "@/data/packaging";
import { cleanInquiry, inquiryText, inquiryTypes, isInquiryType, validateInquiry, type InquiryErrors, type InquiryField, type InquiryType } from "@/lib/inquiry";
import { Link } from "@/i18n/navigation";

type Props = { type: InquiryType; t: Ui["form"]; grades: Ui["grades"]; packs: Ui["packs"] };
type Values = Partial<Record<InquiryField, string>>;
type Status = { state: "idle" | "sending" } | { state: "ok"; email: string } | { state: "error"; code: "unconfigured" | "failed" | "limited"; brief: string; subject: string };

const prefillable: InquiryField[] = ["grade", "quantity", "unit", "pack", "details", "organic"];

/** On the quote page the form is prefilled from the address (product page and calculator links). */
export function InquiryForm(props: Props) {
  if (props.type !== "quote") return <Form {...props} initial={{}} />;
  return <Suspense fallback={<Form {...props} initial={{}} />}><Prefilled {...props} /></Suspense>;
}

function Prefilled(props: Props) {
  const params = useSearchParams();
  const initial: Values = {};
  for (const key of prefillable) { const v = params.get(key); if (v) initial[key] = v.slice(0, 500); }
  const type = params.get("type");
  return <Form key={params.toString()} {...props} type={isInquiryType(type) ? type : props.type} initial={initial} />;
}

function Form({ type: startType, t, grades, packs: packNames, initial }: Props & { initial: Values }) {
  const id = useId();
  const [type, setType] = useState<InquiryType>(startType);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const started = useRef(0);
  const result = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => { if (status.state === "ok" || status.state === "error") result.current?.focus(); }, [status]);

  const order = type === "quote" || type === "private-label";
  const isPrivate = type === "private-label";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const raw: Record<string, unknown> = Object.fromEntries(data);
    raw.type = type;
    raw.docs = data.getAll("docs").join(", ");
    const inquiry = cleanInquiry(raw);
    const found = validateInquiry(inquiry);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }

    const labels: Record<InquiryField, string> = { name: t.name, company: t.company, email: t.email, phone: t.phone, country: t.country, application: t.application, grade: t.grade, organic: t.organic, quantity: t.quantity, unit: t.unit, pack: t.pack, docs: t.docs, sample: t.types.sample, brand: t.brand, capacity: t.capacity, label: t.label, details: t.details };
    const brief = `${t.types[type]}\n\n${inquiryText(inquiry, labels)}`;
    const subject = `${t.types[type]}: ${inquiry.company || inquiry.name}`;
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...inquiry, website: raw.website, elapsed: Date.now() - started.current }) });
      const body = (await res.json()) as { ok?: boolean; code?: string };
      if (res.ok && body.ok === true) setStatus({ state: "ok", email: inquiry.email! });
      else setStatus({ state: "error", code: body.code === "unconfigured" || body.code === "limited" ? body.code : "failed", brief, subject });
    } catch {
      setStatus({ state: "error", code: "failed", brief, subject });
    }
  }

  const field = (name: InquiryField, label: string, control: (p: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode, required = false) => {
    const err = errors[name as keyof InquiryErrors];
    return (
      <div className="field">
        <label htmlFor={`${id}-${name}`}>{label}{!required && <span className="muted"> ({t.optional})</span>}</label>
        {control({ id: `${id}-${name}`, name, ...(err ? { "aria-invalid": true as const, "aria-describedby": `${id}-${name}-e` } : {}) })}
        {err && <p className="field-error" id={`${id}-${name}-e`}>{t.errors[name as keyof InquiryErrors]}</p>}
      </div>
    );
  };

  if (status.state === "ok") {
    return (
      <div className="form-result ok" ref={result} tabIndex={-1} role="status">
        <p>{t.ok.replace("{email}", status.email)}</p>
        <button type="button" className="btn btn-quiet" onClick={() => setStatus({ state: "idle" })}>{t.another}</button>
      </div>
    );
  }

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      {startType !== "private-label" && startType !== "general" && (
        <fieldset className="full">
          <legend>{t.type}</legend>
          <div className="chips">
            {inquiryTypes.map((v) => <label key={v}><input type="radio" name="type" value={v} checked={type === v} onChange={() => { setType(v); setErrors({}); }} /><span>{t.types[v]}</span></label>)}
          </div>
        </fieldset>
      )}
      {field("name", t.name, (p) => <input {...p} autoComplete="name" required />, true)}
      {field("company", t.company, (p) => <input {...p} autoComplete="organization" />)}
      {field("email", t.email, (p) => <input {...p} type="email" autoComplete="email" dir="ltr" required />, true)}
      {field("phone", t.phone, (p) => <input {...p} type="tel" autoComplete="tel" dir="ltr" />)}
      {type !== "general" && (<>
        {field("country", t.country, (p) => <input {...p} autoComplete="country-name" required />, true)}
        {field("grade", t.grade, (p) => <select {...p} defaultValue={initial.grade ?? ""}><option value="">{t.gradeUnsure}</option>{gradeIds.map((g) => <option key={g} value={g}>{grades[g]}</option>)}</select>)}
      </>)}
      {order && (<>
        {field("quantity", t.quantity, (p) => <input {...p} inputMode="decimal" defaultValue={initial.quantity ?? ""} required />, true)}
        {field("unit", t.unit, (p) => <select {...p} key={type} defaultValue={initial.unit ?? (isPrivate ? "pcs" : "L")}>{(["L", "kg", "pcs"] as const).map((u) => <option key={u} value={u}>{t.units[u]}</option>)}</select>)}
      </>)}
      {type === "quote" && field("pack", t.pack, (p) => <select {...p} defaultValue={initial.pack ?? ""}><option value="">{t.packAny}</option>{packs.map((k) => <option key={k.id} value={k.id}>{packNames[k.id].name}</option>)}</select>)}
      {isPrivate && (<>
        {field("capacity", t.capacity, (p) => <input {...p} />)}
        {field("brand", t.brand, (p) => <input {...p} />)}
      </>)}
      {type !== "general" && field("organic", t.organic, (p) => <select {...p} defaultValue={initial.organic ?? "no"}>{(["no", "yes", "unsure"] as const).map((o) => <option key={o} value={o}>{t.organicOptions[o]}</option>)}</select>)}
      {type !== "general" && field("application", t.application, (p) => <input {...p} />)}
      {isPrivate && <div className="full">{field("label", t.label, (p) => <textarea {...p} rows={3} />)}</div>}
      {type !== "general" && type !== "sample" && (
        <fieldset className="full checks">
          <legend>{t.docs} <span className="muted">({t.optional})</span></legend>
          {(Object.keys(t.docOptions) as (keyof typeof t.docOptions)[]).map((k) => <label key={k}><input type="checkbox" name="docs" value={t.docOptions[k]} />{t.docOptions[k]}</label>)}
        </fieldset>
      )}
      {order && <label className="full check"><input type="checkbox" name="sample" value="yes" />{t.wantSample}</label>}
      <div className="full">{field("details", t.details, (p) => <textarea {...p} rows={5} defaultValue={initial.details ?? ""} />, type === "general")}</div>
      <div className="hp" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="full form-end">
        {Object.keys(errors).length > 0 && <p className="field-error" role="alert">{t.errors.summary}</p>}
        <button className="btn" type="submit" disabled={status.state === "sending"}>{status.state === "sending" ? t.sending : t.send}</button>
        <p className="muted"><Link href="/privacy-policy">{t.consent}</Link></p>
      </div>
      {status.state === "error" && (
        <div className="full form-result" ref={result} tabIndex={-1} role="alert">
          <p>{t[status.code]}</p>
          <p className="actions">
            <a className="btn" href={`mailto:${business.email}?subject=${encodeURIComponent(status.subject)}&body=${encodeURIComponent(status.brief)}`}>{t.byEmail}</a>
            <a className="btn btn-quiet" href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(status.brief)}`} target="_blank" rel="noopener">{t.byWhatsapp}</a>
          </p>
        </div>
      )}
    </form>
  );
}
