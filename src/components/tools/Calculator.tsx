"use client";

import { useId, useState } from "react";
import type { Ui } from "@/content";
import type { Locale } from "@/i18n/routing";
import { grades as gradeIds, packs, type Grade, type PackId } from "@/data/packaging";
import { business } from "@/data/business";
import { formatNumber } from "@/data/reference";
import { containersNeeded, finishedLitres, inputLitres, litresToKg, validatePlan } from "@/lib/calc";
import { Link } from "@/i18n/navigation";

type Props = { locale: Locale; t: Ui["calc"]; grades: Ui["grades"]; packs: Ui["packs"]; litre: string; density: readonly [number, number]; densityText: string };

const toNumber = (s: string) => (s.trim() === "" ? NaN : Number(s.replace(",", ".")));

export function Calculator({ locale, t, grades, packs: names, litre, density, densityText }: Props) {
  const id = useId();
  const [units, setUnits] = useState("1000");
  const [capacity, setCapacity] = useState("100");
  const [loss, setLoss] = useState("5");
  const [grade, setGrade] = useState<Grade>("cosmetic");
  const [pack, setPack] = useState<PackId>("can25");

  const plan = { units: toNumber(units), capacityMl: toNumber(capacity), lossPercent: toNumber(loss) };
  const valid = validatePlan(plan);
  const finished = valid ? finishedLitres(plan) : 0;
  const input = valid ? inputLitres(plan) : 0;
  const n = (v: number, d = 1) => formatNumber(v, locale, d);
  const chosen = packs.find((p) => p.id === pack)!;
  const need = containersNeeded(input, chosen.litres);
  const spare = (s: number) => (s < 0.05 ? t.exact : `${n(s)} ${litre} ${t.spare}`);
  const query = new URLSearchParams({
    type: "quote", grade, pack, quantity: String(Math.round(input * 10) / 10), unit: "L",
    details: `${plan.units} × ${plan.capacityMl} ml; ${t.loss} ${plan.lossPercent}; ${need.count} × ${names[pack].name}`,
  });

  const field = (key: string, label: string, value: string, set: (v: string) => void, help?: string) => (
    <div className="field">
      <label htmlFor={`${id}-${key}`}>{label}</label>
      <input id={`${id}-${key}`} inputMode="decimal" autoComplete="off" value={value} onChange={(e) => set(e.target.value)} aria-describedby={help ? `${id}-${key}-help` : undefined} aria-invalid={!valid || undefined} />
      {help && <p className="muted" id={`${id}-${key}-help`}>{help}</p>}
    </div>
  );

  return (
    <div className="calc">
      <div className="calc-form" role="group" aria-label={t.title}>
        {field("units", t.units, units, setUnits)}
        {field("capacity", t.capacity, capacity, setCapacity)}
        {field("loss", t.loss, loss, setLoss, t.lossHelp)}
        <div className="field">
          <label htmlFor={`${id}-grade`}>{t.grade}</label>
          <select id={`${id}-grade`} value={grade} onChange={(e) => setGrade(e.target.value as Grade)}>{gradeIds.map((g) => <option key={g} value={g}>{grades[g]}</option>)}</select>
        </div>
        <div className="field">
          <label htmlFor={`${id}-pack`}>{t.pack}</label>
          <select id={`${id}-pack`} value={pack} onChange={(e) => setPack(e.target.value as PackId)}>{packs.map((p) => <option key={p.id} value={p.id}>{names[p.id].name}</option>)}</select>
        </div>
      </div>
      <div className="calc-result" aria-live="polite">
        {!valid ? <p className="calc-error">{t.invalid}</p> : (
          <>
            <dl>
              <div className="calc-main"><dt>{t.input}</dt><dd>{n(input)} {litre}</dd></div>
              <div><dt>{t.finished}</dt><dd>{n(finished, 2)} {litre}</dd></div>
              <div><dt>{t.weight}</dt><dd><bdi dir="ltr">{n(litresToKg(input, density[0]))}–{n(litresToKg(input, density[1]))} kg</bdi></dd></div>
              <div><dt>{t.fill}</dt><dd>{n(need.count)} × {names[pack].name}<small>{spare(need.spare)}</small></dd></div>
            </dl>
            <div className="calc-alt">
              <h3>{t.compare}</h3>
              <ul>
                {packs.filter((p) => p.id !== pack).map((p) => {
                  const c = containersNeeded(input, p.litres);
                  return <li key={p.id}><span>{n(c.count)} × {names[p.id].name}</span><span>{spare(c.spare)}</span></li>;
                })}
              </ul>
            </div>
            {input < business.minimums.bulkLitres.value && <p className="callout">{t.min}</p>}
            <Link className="btn btn-light" href={`/request-quote?${query}`} rel="nofollow">{t.send}</Link>
            <p className="calc-note">{t.formula} {t.weightNote.replace("{range}", `\u2066${densityText}\u2069`)}</p>
          </>
        )}
      </div>
    </div>
  );
}
