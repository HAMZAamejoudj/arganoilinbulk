export type Grade = "cosmetic" | "culinary";
export const grades: Grade[] = ["cosmetic", "culinary"];

/**
 * Formats the group already publishes and photographs. Exact container model, closure and stock are
 * confirmed in each quotation. Outline sizes (cm) are typical for the container class and only drive
 * the scale drawing.
 */
export const packs = [
  { id: "bottle1", litres: 1, bulk: true, image: "oil1l", w: 9, h: 26, shape: "bottle" },
  { id: "can5", litres: 5, bulk: true, image: "jerrycans", w: 19, h: 29, shape: "can" },
  { id: "can25", litres: 25, bulk: true, image: "cartons", w: 29, h: 45, shape: "can" },
  { id: "drum200", litres: 200, bulk: true, image: "drums", w: 58, h: 88, shape: "drum" },
  { id: "ibc1000", litres: 1000, bulk: true, image: "ibcRow", w: 120, h: 116, shape: "ibc" },
] as const;

export type Pack = (typeof packs)[number];
export type PackId = Pack["id"];
export const isPackId = (v: string): v is PackId => packs.some((p) => p.id === v);
