import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import { guides } from "@/data/products";
import { images, type ImageId } from "@/data/images";
import { Link } from "@/i18n/navigation";
import { getDoc, getUi } from "@/lib/content";

export function GuideList({ locale, exclude }: { locale: Locale; exclude?: (typeof guides)[number] }) {
  const t = getUi(locale);
  return (
    <ul className="guides">
      {guides.filter((g) => g !== exclude).map((g) => {
        const { meta } = getDoc(locale, `blog/${g}`);
        const id = meta.img as ImageId;
        return (
          <li key={g}>
            <Image src={images[id].src} alt={t.img[id]} width={images[id].width} height={images[id].height} sizes="(min-width: 900px) 280px, 40vw" />
            <div>
              <p className="muted">{meta.category}</p>
              <h3><Link href={`/blog/${g}`}>{meta.h1}</Link></h3>
              <p>{meta.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
