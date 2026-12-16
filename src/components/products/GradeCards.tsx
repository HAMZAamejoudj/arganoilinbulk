import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import { images } from "@/data/images";
import { products } from "@/data/products";
import { Link } from "@/i18n/navigation";
import { getDoc, getUi } from "@/lib/content";

export function GradeCards({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  return (
    <div className="grades">
      {products.map((p) => {
        const { meta } = getDoc(locale, `products/${p.slug}`);
        const img = p.images[0];
        return (
          <article key={p.slug} className={`grade grade-${p.grade}`}>
            <Image src={images[img].src} alt={t.img[img]} width={images[img].width} height={images[img].height} sizes="(min-width: 900px) 46vw, 100vw" />
            <div>
              <h3><Link href={`/products/${p.slug}`}>{meta.name}</Link></h3>
              <p>{meta.lead}</p>
              <p><Link className="text-link" href={`/products/${p.slug}`} aria-label={`${t.product.see}: ${meta.name}`}>{t.product.see}</Link></p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
