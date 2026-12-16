import type { Locale } from "@/i18n/routing";
import type { products } from "@/data/products";
import { images } from "@/data/images";
import type { Doc } from "@/lib/markdown";
import { getUi } from "@/lib/content";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Gallery } from "./Gallery";
import { ProductOrder } from "./ProductOrder";

export function ProductHero({ locale, doc, product, trail }: { locale: Locale; doc: Doc; product: (typeof products)[number]; trail: { name: string; path: string }[] }) {
  const t = getUi(locale);
  const facts = doc.meta.facts.split(";").map((f) => f.split("|"));
  return (
    <header className="wrap product-hero">
      <Gallery label={t.a11y.gallery} view={t.product.view} photos={product.images.map((i) => ({ ...images[i], alt: t.img[i] }))} />
      <div>
        <Breadcrumb trail={trail} label={t.a11y.breadcrumb} />
        <h1>{doc.meta.h1}</h1>
        <p className="lead">{doc.meta.lead}</p>
        <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <ProductOrder locale={locale} grade={product.grade} t={t.product} packs={t.packs} litre={t.scale.litres} />
      </div>
    </header>
  );
}
