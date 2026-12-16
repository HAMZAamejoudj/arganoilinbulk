import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/routing";
import { business, indexingAllowed, siteUrl } from "@/data/business";
import type { Doc } from "./markdown";

export const localePath = (locale: Locale, path = "") => {
  const joined = [locale === "en" ? "" : locale, path].filter(Boolean).join("/");
  return `/${joined}`;
};
export const absolute = (locale: Locale, path = "") => siteUrl + localePath(locale, path);

export const languageAlternates = (path: string) => ({
  ...Object.fromEntries(locales.map((l) => [l, absolute(l, path)])),
  "x-default": absolute("en", path),
});

const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_FR", ar: "ar_MA", es: "es_ES" };

export function pageMetadata(locale: Locale, path: string, doc: Doc): Metadata {
  const { title, description } = doc.meta;
  const url = absolute(locale, path);
  const image = { url: `${siteUrl}/images/brand/og.jpg`, width: 1200, height: 630 };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    robots: indexingAllowed ? { index: true, follow: true, "max-image-preview": "large" } : { index: false, follow: false },
    openGraph: { title, description, url, siteName: business.site, locale: ogLocale[locale], type: path.startsWith("blog/") ? "article" : "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
