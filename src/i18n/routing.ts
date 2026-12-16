import { defineRouting } from "next-intl/routing";

export const locales = ["en", "fr", "ar", "es"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "as-needed",
  // No redirects based on browser language or location: every URL is stable for people and crawlers.
  localeDetection: false,
  // hreflang is written in page metadata, so the header version is switched off.
  alternateLinks: false,
  localeCookie: false,
});

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
