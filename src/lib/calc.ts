export interface PlanInput {
  units: number;
  capacityMl: number;
  /** Share of the oil you draw that never reaches a bottle, in percent of the INPUT volume. */
  lossPercent: number;
}

const round = (n: number, d = 6) => Math.round(n * 10 ** d) / 10 ** d;

export function finishedLitres({ units, capacityMl }: Pick<PlanInput, "units" | "capacityMl">) {
  return round((units * capacityMl) / 1000);
}

/** Loss is a fraction of the input, so input = finished / (1 - loss). */
export function inputLitres(input: PlanInput) {
  const loss = input.lossPercent / 100;
  if (loss < 0 || loss >= 1) throw new RangeError("Loss must be from 0 up to, but not including, 100%");
  return round(finishedLitres(input) / (1 - loss));
}

export function containersNeeded(litres: number, packLitres: number) {
  const count = litres <= 0 ? 0 : Math.ceil(round(litres / packLitres));
  return { count, total: count * packLitres, spare: round(count * packLitres - litres) };
}

export const litresToKg = (litres: number, density: number) => round(litres * density);
export const kgToLitres = (kg: number, density: number) => round(kg / density);

export function validatePlan({ units, capacityMl, lossPercent }: PlanInput) {
  return Number.isFinite(units) && units > 0 && units <= 1e7
    && Number.isFinite(capacityMl) && capacityMl > 0 && capacityMl <= 1e6
    && Number.isFinite(lossPercent) && lossPercent >= 0 && lossPercent <= 50;
}
