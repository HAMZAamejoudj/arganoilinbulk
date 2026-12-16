import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import { images, type ImageId } from "@/data/images";
import type { Doc, Section } from "@/lib/markdown";
import { getUi } from "@/lib/content";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { Blocks } from "./Blocks";

const APPLICATION_ICONS = [
  "/images/icons/skin-care.webp",
  "/images/icons/hair-care.webp",
  "/images/icons/body-massage.webp",
  "/images/icons/culinary-food.webp",
];

const APPLICATION_SUB: Record<Locale, string> = {
  en: "Cosmetic and culinary grades serve four main product categories.",
  fr: "Les qualités cosmétique et alimentaire répondent à quatre grandes catégories.",
  ar: "تخدم الدرجتان التجميلية والغذائية أربع فئات رئيسية من المنتجات.",
  es: "Los grados cosmético y culinario cubren cuatro categorías principales.",
};

function Groups({ s, locale }: { s: Section; locale: Locale }) {
  if (!s.groups.length) return null;
  if (s.layout === "faq") {
    return (
      <div className="faq">
        {s.groups.map((g) => (
          <details key={g.id} id={g.id}><summary><span className="faq-title">{g.title}</span></summary><div className="faq-a"><Blocks blocks={g.blocks} locale={locale} label={g.title} /></div></details>
        ))}
      </div>
    );
  }
  const List = s.layout === "steps" ? "ol" : "div";
  const Item = s.layout === "steps" ? "li" : "div";
  const isApps = s.id === "applications";
  return (
    <List className={`groups groups-${s.layout}`}>
      {s.groups.map((g, i) => (
        <Item key={g.id}>
          {isApps && APPLICATION_ICONS[i] && (
            <span className="group-icon">
              <Image src={APPLICATION_ICONS[i]} alt={g.title} width={40} height={40} />
            </span>
          )}
          <p className="group-title">{g.title}</p>
          <Blocks blocks={g.blocks} locale={locale} label={g.title} />
        </Item>
      ))}
    </List>
  );
}

const VARIANTS: Array<"wave" | "s-curve" | "asymmetric"> = ["wave", "s-curve", "asymmetric"];

export function Sections({ doc, locale, article = false }: { doc: Doc; locale: Locale; path: string; article?: boolean }) {
  const t = getUi(locale);
  return doc.sections.map((s, idx) => {
    const body = <><Blocks blocks={s.blocks} locale={locale} label={s.title} /><Groups s={s} locale={locale} /></>;
    const img = s.img ? images[s.img as ImageId] : null;
    if (s.img && !img) throw new Error(`Unknown image: ${s.img}`);
    const id = s.img as ImageId;
    const className = ["sec", `sec-${s.layout}`, s.tone, article && "in-article"].filter(Boolean).join(" ");
    const isBand = s.tone === "band";
    const prevBand = idx > 0 && doc.sections[idx - 1].tone === "band";
    const nextBand = idx < doc.sections.length - 1 && doc.sections[idx + 1].tone === "band";
    const variant = VARIANTS[idx % VARIANTS.length];
    const photo = img && (
      <figure className="photo">
        {/* Wide crops for full-bleed photos; natural proportions everywhere else. */}
        <Image src={img.src} alt={t.img[id]} width={img.width} height={img.height} sizes={s.layout === "photo" ? "100vw" : "(min-width: 900px) 42vw, 100vw"} />
      </figure>
    );
    return (
      <div key={s.id}>
        {!article && isBand && !prevBand && (
          <SectionDivider from="cream" to="sand" variant={variant} goldLine flip={idx % 2 === 1} />
        )}
        <section id={s.id} className={className} aria-labelledby={`${s.id}-title`}>
          {s.layout === "photo" && photo}
          <div className="wrap sec-grid">
            <div className="sec-head">
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              {s.id === "applications" && <p className="sec-sub">{APPLICATION_SUB[locale]}</p>}
            </div>
            <div className="sec-body">{body}</div>
            {s.layout === "split" && photo}
          </div>
        </section>
        {!article && isBand && !nextBand && (
          <SectionDivider from="sand" to="cream" variant={VARIANTS[(idx + 1) % VARIANTS.length]} goldLine flip={idx % 2 === 0} />
        )}
      </div>
    );
  });
}
