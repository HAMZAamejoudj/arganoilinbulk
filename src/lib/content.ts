import "server-only";
import { cache } from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "@/i18n/routing";
import { formatReference } from "@/data/reference";
import { ui } from "@/content";
import { parse, type Doc } from "./markdown";

export const getDoc = cache((locale: Locale, path: string): Doc => {
  const file = join(process.cwd(), "src/content", locale, `${path || "home"}.md`);
  const raw = readFileSync(file, "utf8").replace(/\{\{(\w+)\}\}/g, (_, key: string) => formatReference(key, locale));
  return parse(raw);
});

export const getUi = (locale: Locale) => ui[locale];
