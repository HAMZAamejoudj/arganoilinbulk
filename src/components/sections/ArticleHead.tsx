import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import { images, type ImageId } from "@/data/images";
import type { Doc } from "@/lib/markdown";
import { getUi } from "@/lib/content";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export function ArticleHead({ locale, doc, trail }: { locale: Locale; doc: Doc; trail: { name: string; path: string }[] }) {
  const t = getUi(locale);
  const id = doc.meta.img as ImageId;
  const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-AE-u-nu-latn" : locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(doc.meta.updated));
  return (
    <header className="article-head wrap">
      <div>
        <Breadcrumb trail={trail} label={t.a11y.breadcrumb} />
        <h1>{doc.meta.h1}</h1>
        <p className="lead">{doc.meta.lead}</p>
        <p className="muted">{t.blog.by}. {t.blog.updated} <time dateTime={doc.meta.updated}>{date}</time></p>
      </div>
      <Image src={images[id].src} alt={t.img[id]} width={images[id].width} height={images[id].height} sizes="(min-width: 900px) 36vw, 100vw" priority />
    </header>
  );
}
