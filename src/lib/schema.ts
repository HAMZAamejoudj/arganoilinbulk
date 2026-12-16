import type { Locale } from "@/i18n/routing";
import { business, siteUrl } from "@/data/business";
import { images, type ImageId } from "@/data/images";
import { absolute } from "./seo";
import type { Doc } from "./markdown";

const orgId = `${siteUrl}/#organization`;

export const organizationSchema = () => ({
  "@type": "Organization",
  "@id": orgId,
  name: business.operator,
  url: business.operatorUrl,
  brand: { "@type": "Brand", name: business.site, logo: `${siteUrl}/images/brand/logo.png` },
  email: business.email,
  telephone: business.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    postalCode: business.address.postalCode,
    addressLocality: business.address.city,
    addressCountry: business.address.country,
  },
  sameAs: business.social,
});

export const websiteSchema = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: business.site,
  inLanguage: locale,
  publisher: { "@id": orgId },
});

export const breadcrumbSchema = (locale: Locale, trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: absolute(locale, t.path) })),
});

/** No offers, price, rating or availability: the product is sold by quotation only. */
export const productSchema = (locale: Locale, path: string, doc: Doc, imgs: ImageId[], category: string) => ({
  "@type": "Product",
  "@id": `${absolute(locale, path)}#product`,
  name: doc.meta.name,
  description: doc.meta.description,
  category,
  image: imgs.map((i) => siteUrl + images[i].src),
  brand: { "@type": "Brand", name: business.site },
  countryOfOrigin: { "@type": "Country", name: "Morocco" },
  url: absolute(locale, path),
});

export const articleSchema = (locale: Locale, path: string, doc: Doc) => ({
  "@type": "BlogPosting",
  headline: doc.meta.h1,
  description: doc.meta.description,
  inLanguage: locale,
  datePublished: doc.meta.published,
  dateModified: doc.meta.updated,
  image: siteUrl + images[doc.meta.img as ImageId].src,
  author: { "@id": orgId },
  publisher: { "@id": orgId },
  mainEntityOfPage: absolute(locale, path),
});
