import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { isLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getUi } from "@/lib/content";

export const metadata: Metadata = { title: "404", robots: { index: false } };

export default async function NotFound() {
  const current = await getLocale();
  const t = getUi(isLocale(current) ? current : "en");
  return (
    <section className="page-head wrap not-found">
      <h1>{t.notFound.title}</h1>
      <p className="lead">{t.notFound.text}</p>
      <ul className="plain-links">
        <li><Link href="/">{t.notFound.home}</Link></li>
        <li><Link href="/products">{t.nav.products}</Link></li>
        <li><Link href="/bulk-wholesale">{t.nav.bulk}</Link></li>
        <li><Link href="/quality">{t.nav.quality}</Link></li>
        <li><Link href="/contact">{t.nav.contact}</Link></li>
      </ul>
    </section>
  );
}
