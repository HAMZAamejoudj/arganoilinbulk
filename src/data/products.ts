import type { Grade } from "./packaging";
import type { ImageId } from "./images";

/**
 * Only grades the group already publishes. A deodorized grade and a separately sold certified-organic
 * grade were researched and left out: no evidence of either as a distinct product was found.
 */
export const products: { slug: string; grade: Grade; images: ImageId[] }[] = [
  { slug: "cosmetic-argan-oil", grade: "cosmetic", images: ["oil1l", "filling", "ibcRow", "droppers"] },
  { slug: "culinary-argan-oil", grade: "culinary", images: ["kernels", "drip", "jerrycans", "drums"] },
];

export const guides = ["acid-value-peroxide-value", "virgin-vs-deodorized-argan-oil", "argan-oil-storage-shelf-life", "calculate-argan-oil-requirements"] as const;

export const standardPages = ["products", "benefits", "private-label", "bulk-wholesale", "packaging", "quality", "sourcing", "about", "faq", "contact", "request-quote", "blog", "privacy-policy", "terms"] as const;
export type StandardPage = (typeof standardPages)[number];

export const allPaths = ["", ...standardPages, ...products.map((p) => `products/${p.slug}`), ...guides.map((g) => `blog/${g}`)];
