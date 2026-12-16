"use client";

import { useState, type Ref } from "react";
import { X } from "lucide-react";
import type { Ui } from "@/content";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";

type Entry = { path: string; title: string; text: string; sections: [string, string][] };

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");

export function SearchDialog({ ref, locale, t }: { ref: Ref<HTMLDialogElement>; locale: Locale; t: Pick<Ui, "a11y" | "search"> }) {
  const [index, setIndex] = useState<Entry[] | null>(null);
  const [q, setQ] = useState("");

  const load = () => {
    if (!index) fetch(`/search-index/${locale}`).then((r) => r.json()).then(setIndex).catch(() => setIndex(null));
  };
  const words = fold(q).split(/\s+/).filter((w) => w.length > 1);
  const results = !index || !words.length ? [] : index
    .map((e) => {
      const title = fold(e.title), text = fold(e.text);
      const hit = e.sections.find(([, s]) => words.some((w) => fold(s).includes(w)));
      const all = `${title} ${text} ${fold(e.sections.map((s) => s[1]).join(" "))}`;
      const score = words.every((w) => all.includes(w)) ? words.reduce((n, w) => n + (title.includes(w) ? 3 : 0) + (text.includes(w) ? 1 : 0), 1) : 0;
      return { e, hit, score };
    })
    .filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 7);

  const close = (el: HTMLElement) => el.closest("dialog")?.close();

  return (
    <dialog ref={ref} className="search" aria-label={t.a11y.search} onFocus={load} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div className="search-box">
        <div className="search-row">
          <input type="search" value={q} autoFocus aria-label={t.search.placeholder} placeholder={t.search.placeholder} onChange={(e) => setQ(e.target.value)} />
          <button type="button" className="icon-btn" aria-label={t.a11y.close} onClick={(e) => close(e.currentTarget)}><X size={22} aria-hidden /></button>
        </div>
        <div aria-live="polite">
          {!words.length ? <p className="muted">{t.search.hint}</p> : index && !results.length ? <p className="muted">{t.search.empty.replace("{q}", q)}</p> : null}
        </div>
        <ul>
          {results.map(({ e, hit }) => (
            <li key={e.path}>
              <Link href={hit ? `${e.path}#${hit[0]}` : e.path} onClick={(ev) => close(ev.currentTarget)}>
                <strong>{e.title}</strong><span>{hit ? hit[1] : e.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
