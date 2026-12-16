import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { allPaths } from "@/data/products";
import { getDoc } from "@/lib/content";
import { absolute, languageAlternates } from "@/lib/seo";

/** lastModified comes from the `updated` date in each content file. */
export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: absolute(locale, path),
      lastModified: getDoc(locale, path).meta.updated,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
