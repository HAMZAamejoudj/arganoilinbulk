import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/routing";
import { packs, type Pack } from "@/data/packaging";
import { getUi } from "@/lib/content";

/** Outline drawings, 1 unit = 1 cm, so the containers keep their real proportions to each other. */
export function PackShape({ pack }: { pack: Pack }) {
  const { w, h, shape } = pack;
  const line = { fill: "none", stroke: "var(--color-deep)", strokeWidth: 1.4, vectorEffect: "non-scaling-stroke" } as const;
  return (
    <svg viewBox={`-1 -1 ${w + 2} ${h + 2}`} aria-hidden focusable="false">
      {shape === "bottle" && (<>
        <path d="M1 10 Q1 7 3.4 5.5 V1 H5.6 V5.5 Q8 7 8 10 V24 Q8 26 6 26 H3 Q1 26 1 24Z" fill="#fff" />
        <path d="M1 10.5 H8 V24 Q8 26 6 26 H3 Q1 26 1 24Z" fill="var(--color-oil)" />
        <path d="M1 10 Q1 7 3.4 5.5 V1 H5.6 V5.5 Q8 7 8 10 V24 Q8 26 6 26 H3 Q1 26 1 24Z" {...line} />
      </>)}
      {shape === "can" && (() => {
        const top = h * 0.17;
        const body = `M0 ${top + 2} Q0 ${top} 2 ${top} H${w * 0.2} L${w * 0.28} ${h * 0.05} H${w * 0.72} L${w * 0.8} ${top} H${w - 2} Q${w} ${top} ${w} ${top + 2} V${h - 2} Q${w} ${h} ${w - 2} ${h} H2 Q0 ${h} 0 ${h - 2}Z`;
        return (<>
          <path d={body} fill="#fff" />
          <path d={`M0 ${h * 0.3} H${w} V${h - 2} Q${w} ${h} ${w - 2} ${h} H2 Q0 ${h} 0 ${h - 2}Z`} fill="var(--color-oil)" />
          <path d={body} {...line} />
          <rect x={w * 0.38} y={h * 0.095} width={w * 0.24} height={h * 0.045} rx={0.6} fill="var(--color-paper)" stroke="var(--color-deep)" strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
        </>);
      })()}
      {shape === "drum" && (<>
        <rect width={w} height={h} rx={2} fill="var(--color-steel)" />
        <rect x={w * 0.32} y={h * 0.08} width={w * 0.36} height={h * 0.86} fill="#fff" />
        <rect x={w * 0.32} y={h * 0.14} width={w * 0.36} height={h * 0.8} fill="var(--color-oil)" />
        <rect x={w * 0.32} y={h * 0.08} width={w * 0.36} height={h * 0.86} {...line} />
        <rect width={w} height={h} rx={2} {...line} />
        {[0.03, 0.34, 0.66, 0.97].map((y) => <path key={y} d={`M0 ${h * y} H${w * (y > 0.1 && y < 0.9 ? 0.32 : 1)} M${w * 0.68} ${h * y} H${w}`} {...line} />)}
      </>)}
      {shape === "ibc" && (<>
        <rect x={3} y={2} width={w - 6} height={h - 18} rx={5} fill="#fff" />
        <path d={`M3 14 H${w - 3} V${h - 21} Q${w - 3} ${h - 16} ${w - 8} ${h - 16} H8 Q3 ${h - 16} 3 ${h - 21}Z`} fill="var(--color-oil)" />
        <rect x={3} y={2} width={w - 6} height={h - 18} rx={5} {...line} />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${2 + i * ((w - 4) / 5)} 0 V${h - 14}`} {...line} />)}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M1 ${1 + i * ((h - 16) / 3)} H${w - 1}`} {...line} />)}
        <rect x={w / 2 - 6} y={h - 24} width={12} height={9} fill="var(--color-deep)" />
        <path d={`M0 ${h - 13} H${w} V${h - 9} H0Z M4 ${h - 9} H24 V${h} H4Z M${w / 2 - 10} ${h - 9} H${w / 2 + 10} V${h} H${w / 2 - 10}Z M${w - 24} ${h - 9} H${w - 4} V${h} H${w - 24}Z`} fill="var(--color-steel)" stroke="var(--color-deep)" strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
      </>)}
    </svg>
  );
}

export function PackScale({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  return (
    <figure className="scale">
      <ul>
        {packs.map((p) => (
          <li key={p.id}>
            <div className="scale-draw" style={{ "--w": p.w + 2 } as CSSProperties}><PackShape pack={p} /></div>
            <div><strong>{t.packs[p.id].name}</strong><span>{t.packs[p.id].use}</span></div>
          </li>
        ))}
      </ul>
      <figcaption className="muted">{t.scale.caption}</figcaption>
    </figure>
  );
}
