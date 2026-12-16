import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { preload } from "react-dom";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, locales } from "@/i18n/routing";
import { siteUrl } from "@/data/business";
import { getUi } from "@/lib/content";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloating } from "@/components/layout/WhatsAppFloating";
import { JsonLd } from "@/components/JsonLd";

const latin = localFont({ src: "../../fonts/manrope-latin-wght-normal.woff2", variable: "--font-latin", weight: "200 800", display: "swap" });
const arabicFonts = [400, 600].map((w) => `/fonts/ibm-plex-sans-arabic-arabic-${w}-normal.woff2`);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: "/icon.png", shortcut: "/icon.png", apple: "/icon.png" },
};
export const viewport: Viewport = { themeColor: "#f8f7f2" };
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = getUi(locale);
  // The Arabic faces are declared in globals.css and only fetched early where they are used.
  if (locale === "ar") for (const href of arabicFonts) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={latin.variable} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider messages={{}}>
          <a className="skip" href="#main">{t.a11y.skip}</a>
          <Header locale={locale} t={{ a11y: t.a11y, nav: t.nav, search: t.search }} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer locale={locale} />
          <WhatsAppFloating />
        </NextIntlClientProvider>
        <JsonLd data={[organizationSchema(), websiteSchema(locale)]} />
      </body>
    </html>
  );
}
