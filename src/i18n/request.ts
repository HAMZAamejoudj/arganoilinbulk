import { getRequestConfig } from "next-intl/server";
import { isLocale, routing } from "./routing";

// Interface text lives in src/content/<locale>/ui.ts; next-intl is used for routing.
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  return { locale: requested && isLocale(requested) ? requested : routing.defaultLocale, messages: {} };
});
