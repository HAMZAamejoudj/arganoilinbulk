import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import { isLocale } from "@/i18n/routing";
import { images } from "@/data/images";
import { getDoc, getUi } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { Sections } from "@/components/sections/Sections";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { SectionDivider } from "@/components/layout/SectionDivider";

type Props = { params: Promise<{ locale: string }> };

function splitHeroTitle(title: string): { main: string; accent: string } {
  const words = title.trim().split(/\s+/);
  if (words.length <= 3) return { main: title, accent: "" };
  return {
    main: words.slice(0, -2).join(" "),
    accent: words.slice(-2).join(" "),
  };
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, "", getDoc(locale, ""));
}

const VIDEO_COPY: Record<string, { title: string; lead: string; text: string; aria: string }> = {
  en: {
    title: "Inside our argan oil facility",
    lead: "From cold-pressed extraction to bulk filling and export preparation in Marrakech.",
    text: "See how our bulk cosmetic and culinary argan oil is processed, packed in food-grade jerrycans and drums, and prepared for international dispatch with full batch traceability.",
    aria: "Video showing Moroccan argan oil bulk production and export preparation",
  },
  fr: {
    title: "Au cœur de notre unité de production",
    lead: "De l’extraction à froid au conditionnement en vrac et à la préparation export à Marrakech.",
    text: "Découvrez comment notre huile d’argan cosmétique et alimentaire en vrac est pressée, conditionnée en bidons et fûts, et préparée pour l’expédition internationale avec traçabilité complète.",
    aria: "Vidéo présentant la production et la préparation export d’huile d’argan en vrac",
  },
  ar: {
    title: "جولة داخل وحدة إنتاج زيت الأركان",
    lead: "من العصر البارد إلى التعبئة بالجملة وتجهيز الشحنات للتصدير من مراكش.",
    text: "شاهد مراحل تجهيز زيت الأركان التجميلي والغذائي بالجملة، وتعبئته في الجراكن والبراميل المخصصة، وإعداده للشحن الدولي مع تتبع كامل لكل دفعة.",
    aria: "فيديو يوضح إنتاج زيت الأركان المغربي بالجملة وتجهيزه للتصدير",
  },
  es: {
    title: "Dentro de nuestra planta de producción",
    lead: "Desde la extracción en frío hasta el envasado a granel y la preparación de exportación en Marrakech.",
    text: "Vea cómo se procesa nuestro aceite de argán cosmético y culinario a granel, se envasa en garrafas y bidones y se prepara para el envío internacional con trazabilidad completa.",
    aria: "Vídeo sobre la producción y exportación de aceite de argán marroquí a granel",
  },
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const doc = getDoc(locale, "");
  const t = getUi(locale);
  const heroTitleParts = splitHeroTitle(doc.meta.h1);

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__glow" aria-hidden="true" />
        <div className="wrap home-hero__grid">
          <div className="home-hero-text">
            <h1>
              {heroTitleParts.main}
              {heroTitleParts.accent && (
                <>
                  {" "}
                  <em className="home-hero__accent">
                    {heroTitleParts.accent}
                    <svg
                      className="home-hero__swoosh"
                      viewBox="0 0 220 14"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 10.5C68 1.5 148 0.5 218 7.5C148 4.2 68 5.2 2 10.5Z"
                        fill="#FFF6D6"
                      />
                    </svg>
                  </em>
                </>
              )}
            </h1>
            <p className="lead">{doc.meta.lead}</p>
            <div className="actions">
              <Link className="btn btn-hero-primary" href="/request-quote">{t.nav.quote}</Link>
              <Link className="btn btn-hero-secondary" href="/products">{t.nav.allGrades}</Link>
            </div>
          </div>
          <div className="home-hero-photo">
            <div className="home-hero-card">
              <Image src={images.nuts.src} alt={t.img.nuts} fill priority sizes="(min-width: 960px) 46vw, 100vw" />
            </div>
          </div>
        </div>
      </section>
      <SectionDivider from="gold" to="cream" variant="wave" goldLine />
      <Sections doc={doc} locale={locale} path="" />
      <section className="sec sec-split" aria-labelledby="video-showcase-title">
        <div className="wrap sec-grid">
          <div className="sec-head">
            <h2 id="video-showcase-title">{VIDEO_COPY[locale].title}</h2>
          </div>
          <div className="sec-body">
            <p className="lead">{VIDEO_COPY[locale].lead}</p>
            <p>{VIDEO_COPY[locale].text}</p>
          </div>
          <figure className="photo video-frame">
            <video
              controls
              muted
              playsInline
              preload="metadata"
              poster="/images/argan-bulk/argan-oil-wholesale-jerrycans-warehouse.webp"
              aria-label={VIDEO_COPY[locale].aria}
            >
              <source src="/videos/moroccan-argan-oil-bulk-production-export.mp4" type="video/mp4" />
            </video>
          </figure>
        </div>
      </section>
      <ClosingCta locale={locale} />
    </>
  );
}
