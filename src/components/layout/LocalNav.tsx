"use client";

import { useEffect, useRef, useState } from "react";

/** Plain anchor links that work without JavaScript; the script only marks the current section. */
export function LocalNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setActive(e.target.id); },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    for (const i of items) { const el = document.getElementById(i.id); if (el) observer.observe(el); }
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const ul = list.current;
    const link = ul?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!ul || !link) return;
    const box = ul.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    if (r.left < box.left || r.right > box.right) ul.scrollBy({ left: r.left - box.left - 24 });
  }, [active]);

  return (
    <nav className="local-nav" aria-label={label}>
      <ul className="wrap" ref={list}>
        {items.map((i) => (
          <li key={i.id}><a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined}>{i.label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
