/**
 * Published reference ranges for argan oil. These describe the oil in general. They are NOT a
 * specification or an analysis of any lot supplied by this company.
 * Source: Gharby & Charrouf 2022, Frontiers in Nutrition 8:804587 (citing Moroccan standard NM 08.5.090).
 */
export const reference = {
  density: [0.906, 0.919],
  refractive: [1.463, 1.472],
  iodine: [91, 110],
  saponification: [189, 199.1],
  oleic: [43, 49.1],
  linoleic: [29.3, 36],
  palmitic: [11.5, 15],
  stearic: [4.3, 7.2],
  linolenicMax: [0.3],
  unsaponMax: [1.1],
  tocopherols: [60, 90],
  gamma: [81, 92],
  acidityEV: [0.8],
  acidityFine: [0.8, 1.5],
  acidityOrdinary: [1.5, 2.5],
  peroxideEV: [15],
  peroxideCosmetic: [10],
  e270: [0.25],
  campesterolMax: [0.4],
  schottenol: [44, 49],
  spinasterol: [34, 44],
} as const satisfies Record<string, readonly number[]>;

export const densityRange = reference.density;

const intl: Record<string, string> = { en: "en-GB", fr: "fr-FR", es: "es-ES", ar: "ar-AE-u-nu-latn" };

export const formatNumber = (n: number, locale: string, digits = 3) =>
  new Intl.NumberFormat(intl[locale] ?? "en-GB", { maximumFractionDigits: digits }).format(n);

export function formatReference(key: string, locale: string): string {
  const range = (reference as Record<string, readonly number[]>)[key];
  if (!range) throw new Error(`Unknown reference value: ${key}`);
  return range.map((n) => formatNumber(n, locale)).join("–");
}
