/** Compressed WebP catalog photographs with descriptive filenames. Alt text: src/content/<locale>/ui.ts. */
export const images = {
  nuts: { src: "/images/argan-bulk/argan-oil-5l-jerrycan-and-1l-bottles-trio.webp", width: 1024, height: 1024 },
  kernels: { src: "/images/argan-bulk/raw-argan-kernels-sun-dried.webp", width: 1024, height: 1024 },
  sorting: { src: "/images/argan-bulk/raw-argan-kernels-sun-dried.webp", width: 1024, height: 1024 },
  press: { src: "/images/argan-bulk/argan-oil-5l-jerrycan-and-1l-bottle-duo.webp", width: 1024, height: 1024 },
  discs: { src: "/images/argan-bulk/argan-oil-5l-jerrycan-and-1l-bottle-duo.webp", width: 1024, height: 1024 },
  drip: { src: "/images/argan-bulk/argan-oil-1l-bottle-moroccan-organica.webp", width: 1024, height: 1024 },
  filling: { src: "/images/argan-bulk/argan-oil-30ml-amber-dropper-bottles.webp", width: 1024, height: 1024 },
  oil1l: { src: "/images/argan-bulk/argan-oil-1l-bottle-moroccan-organica.webp", width: 1024, height: 1024 },
  droppers: { src: "/images/argan-bulk/argan-oil-30ml-amber-dropper-bottles.webp", width: 1024, height: 1024 },
  capped: { src: "/images/argan-bulk/argan-oil-5l-jerrycans-bulk-batch.webp", width: 1024, height: 1024 },
  jerrycans: { src: "/images/argan-bulk/argan-oil-5l-jerrycans-pair.webp", width: 1024, height: 1024 },
  cartons: { src: "/images/argan-bulk/argan-oil-5l-jerrycans-bulk-batch.webp", width: 1024, height: 1024 },
  drums: { src: "/images/argan-bulk/argan-oil-5l-jerrycans-bulk-batch.webp", width: 1024, height: 1024 },
  ibcRow: { src: "/images/argan-bulk/argan-oil-wholesale-jerrycans-warehouse.webp", width: 1024, height: 1024 },
  ibcWrapped: { src: "/images/argan-bulk/argan-oil-wholesale-jerrycans-warehouse.webp", width: 1024, height: 1024 },
  loading: { src: "/images/argan-bulk/argan-oil-wholesale-jerrycans-warehouse.webp", width: 1024, height: 1024 },
} as const;

export type ImageId = keyof typeof images;
