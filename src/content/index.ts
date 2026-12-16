import type { Locale } from "@/i18n/routing";
import { en, type Ui } from "./en/ui";
import { fr } from "./fr/ui";
import { ar } from "./ar/ui";
import { es } from "./es/ui";

export type { Ui };
export const ui: Record<Locale, Ui> = { en, fr, ar, es };
