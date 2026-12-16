/**
 * Single source for company facts. `verified: false` means the value is published on one of the
 * group's own websites but the owner has not confirmed it for this site: see
 * docs/OWNER-VERIFICATION-REQUIRED.md.
 */
export const business = {
  site: "Argan Oil In Bulk",
  operator: "Moroccan Organica",
  operatorUrl: "https://www.moroccanorganica.com/",
  email: "contact@arganoilinbulk.com",
  phone: "+212 726-864565",
  phoneHref: "+212726864565",
  whatsapp: "212726864565",
  address: { street: "Al Massar", postalCode: "40000", city: "Marrakech", country: "MA", verified: true },
  social: [
    "https://www.instagram.com/moroccanorganic/",
    "https://www.facebook.com/moroccanorganica/",
    "https://www.tiktok.com/@moroccanorganica",
  ],
  minimums: {
    bulkLitres: { value: 5, verified: false, source: "moroccanorganica.com/organica/argan-oil-of-morocco" },
    privateLabelPieces: { value: 50, verified: false, source: "moroccanorganica.com" },
  },
} as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.arganoilinbulk.com").replace(/\/$/, "");
export const indexingAllowed = process.env.ALLOW_INDEXING !== "false";
