"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { Ui } from "@/content";
import type { Locale } from "@/i18n/routing";
import { packs, type Grade, type PackId } from "@/data/packaging";
import { formatNumber } from "@/data/reference";
import { Link } from "@/i18n/navigation";

export function ProductOrder({ locale, grade, t, packs: names, litre }: { locale: Locale; grade: Grade; t: Ui["product"]; packs: Ui["packs"]; litre: string }) {
  const [pack, setPack] = useState<PackId>("can25");
  const [count, setCount] = useState(1);
  const litres = packs.find((p) => p.id === pack)!.litres * count;
  const set = (n: number) => setCount(Math.min(9999, Math.max(1, Math.round(n) || 1)));
  const query = `grade=${grade}&pack=${pack}`;
  return (
    <div className="order">
      <fieldset>
        <legend>{t.format}</legend>
        <div className="chips">
          {packs.map((p) => (
            <label key={p.id}><input type="radio" name="pack" value={p.id} checked={pack === p.id} onChange={() => setPack(p.id)} /><span>{names[p.id].name}</span></label>
          ))}
        </div>
      </fieldset>
      <div className="order-row">
        <div>
          <label htmlFor="count">{t.quantity}</label>
          <div className="stepper">
            <button type="button" aria-label={t.more} onClick={() => set(count - 1)}><Minus size={18} aria-hidden /></button>
            <input id="count" type="number" inputMode="numeric" min={1} max={9999} value={count} onChange={(e) => set(Number(e.target.value))} />
            <button type="button" aria-label={t.plus} onClick={() => set(count + 1)}><Plus size={18} aria-hidden /></button>
          </div>
        </div>
        <p aria-live="polite"><span>{t.total}</span><strong>{formatNumber(litres, locale)} {litre}</strong></p>
      </div>
      <Link className="btn" href={`/request-quote?${query}&quantity=${litres}&unit=L`}>{t.quote}</Link>
      <p className="order-links">
        <Link href={`/request-quote?type=sample&${query}`} rel="nofollow">{t.sample}</Link>
        <Link href={`/request-quote?type=documents&${query}`} rel="nofollow">{t.documents}</Link>
      </p>
      <p className="muted">{t.note}</p>
    </div>
  );
}
