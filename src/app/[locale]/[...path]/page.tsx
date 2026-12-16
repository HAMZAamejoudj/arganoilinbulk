import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/routing";
import { allPaths, guides, products } from "@/data/products";
import type { ImageId } from "@/data/images";
import { getDoc, getUi } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, productSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { LocalNav } from "@/components/layout/LocalNav";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { ProductHero } from "@/components/products/ProductHero";
import { ArticleHead } from "@/components/sections/ArticleHead";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { GuideList } from "@/components/sections/GuideList";
import { Sections } from "@/components/sections/Sections";

type Props = { params: Promise<{ locale: string; path: string[] }> };

export const generateStaticParams = () =>
  locales.flatMap((locale) => allPaths.filter(Boolean).map((p) => ({ locale, path: p.split("/") })));

async function resolve(params: Props["params"]): Promise<{ locale: Locale; path: string }> {
  const { locale, path: segments } = await params;
  const path = segments.join("/");
  if (!isLocale(locale) || !path || !allPaths.includes(path)) notFound();
  return { locale, path };
}

export async function generateMetadata({ params }: Props) {
  const { locale, path } = await resolve(params);
  return pageMetadata(locale, path, getDoc(locale, path));
}

const noClosing = new Set(["contact", "request-quote", "privacy-policy", "terms", "private-label"]);
const shortLabel = { products: "products", benefits: "benefits", "private-label": "privateLabel", "bulk-wholesale": "bulk", packaging: "packaging", quality: "quality", sourcing: "sourcing", about: "about", faq: "faq", contact: "contact", "request-quote": "quote", blog: "blog", "privacy-policy": "privacy", terms: "terms" } as const;

export default async function ContentPage({ params }: Props) {
  const { locale, path } = await resolve(params);
  setRequestLocale(locale);
  const doc = getDoc(locale, path);
  const t = getUi(locale);
  const [parent, slug] = path.split("/");
  const product = products.find((p) => path === `products/${p.slug}`);
  const isGuide = parent === "blog" && Boolean(slug);
  const label = (p: string) => t.nav[shortLabel[p as keyof typeof shortLabel]];
  const trail = [
    { name: t.nav.home, path: "" },
    { name: label(parent), path: parent },
    ...(slug ? [{ name: doc.meta.name ?? doc.meta.h1, path }] : []),
  ];
  const nav = doc.sections.filter((s) => s.nav).map((s) => ({ id: s.id, label: s.nav! }));

  return (
    <>
      {product ? (
        <ProductHero locale={locale} doc={doc} product={product} trail={trail} />
      ) : isGuide ? (
        <ArticleHead locale={locale} doc={doc} trail={trail} />
      ) : (
        <header className="page-head-band">
          <div className="page-head wrap">
            <Breadcrumb trail={trail} label={t.a11y.breadcrumb} />
            <h1>{doc.meta.h1}</h1>
            <p className="lead">{doc.meta.lead}</p>
          </div>
          <SectionDivider from="gold" to={nav.length > 2 ? "deep" : "cream"} variant="s-curve" goldLine />
        </header>
      )}
      {nav.length > 2 && <LocalNav items={nav} label={t.a11y.onPage} />}
      <Sections doc={doc} locale={locale} path={path} article={isGuide} />
      {isGuide && (
        <section className="sec band">
          <div className="wrap">
            <h2>{t.blog.related}</h2>
            <GuideList locale={locale} exclude={slug as (typeof guides)[number]} />
          </div>
        </section>
      )}
      {!noClosing.has(path) && <ClosingCta locale={locale} grade={product?.grade} />}
      <JsonLd
        data={[
          breadcrumbSchema(locale, trail),
          ...(product ? [productSchema(locale, path, doc, product.images, t.product.category)] : []),
          ...(isGuide ? [articleSchema(locale, path, doc)] : []),
        ]}
      />
    </>
  );
}
