"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; width: number; height: number; alt: string };

export function Gallery({ photos, label, view }: { photos: Photo[]; label: string; view: string }) {
  const [i, setI] = useState(0);
  const p = photos[i];
  return (
    <section className="gallery" aria-label={label}>
      <div className="gallery-main">
        <Image key={p.src} src={p.src} alt={p.alt} fill sizes="(min-width: 960px) 46vw, 100vw" priority={i === 0} />
      </div>
      <ul>
        {photos.map((t, n) => (
          <li key={t.src}>
            <button type="button" aria-pressed={n === i} aria-label={`${view} ${n + 1}: ${t.alt}`} onClick={() => setI(n)}>
              <Image src={t.src} alt="" width={t.width} height={t.height} sizes="110px" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
