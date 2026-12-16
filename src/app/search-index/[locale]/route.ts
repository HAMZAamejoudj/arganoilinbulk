import { isLocale, locales } from "@/i18n/routing";
import { allPaths } from "@/data/products";
import { getDoc } from "@/lib/content";
import { notFound } from "next/navigation";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const entries = allPaths.map((path) => {
    const { meta, sections } = getDoc(locale, path);
    return { path: `/${path}`, title: meta.h1, text: meta.description, sections: sections.map((s) => [s.id, s.title]) };
  });
  return Response.json(entries, { headers: { "X-Robots-Tag": "noindex" } });
}
