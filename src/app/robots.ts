import type { MetadataRoute } from "next";
import { indexingAllowed, siteUrl } from "@/data/business";

/** While indexing is off, pages stay crawlable so that crawlers can read their noindex tag. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ...(indexingAllowed ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
