import { test } from "node:test";
import assert from "node:assert/strict";
import { containersNeeded, finishedLitres, inputLitres, kgToLitres, litresToKg, validatePlan } from "../src/lib/calc.ts";

test("finished volume: 1,000 bottles of 100 ml is 100 litres", () => {
  assert.equal(finishedLitres({ units: 1000, capacityMl: 100 }), 100);
});

test("loss is applied to the input volume, not added on top", () => {
  assert.equal(inputLitres({ units: 1000, capacityMl: 100, lossPercent: 0 }), 100);
  assert.equal(inputLitres({ units: 1000, capacityMl: 100, lossPercent: 5 }), 105.263158);
  assert.equal(inputLitres({ units: 2000, capacityMl: 30, lossPercent: 4 }), 62.5);
  assert.throws(() => inputLitres({ units: 1, capacityMl: 1, lossPercent: 100 }));
});

test("containers round up, and an exact fit leaves nothing over", () => {
  assert.deepEqual(containersNeeded(105.263158, 25), { count: 5, total: 125, spare: 19.736842 });
  assert.deepEqual(containersNeeded(100, 25), { count: 4, total: 100, spare: 0 });
  assert.equal(containersNeeded(0, 25).count, 0);
  // 45 L from 30 ml bottles must not become 10 cans through floating-point noise
  assert.equal(containersNeeded(inputLitres({ units: 1500, capacityMl: 30, lossPercent: 10 }), 5).count, 10);
});

test("litres and kilograms are never treated as equal", () => {
  assert.equal(litresToKg(200, 0.906), 181.2);
  assert.equal(litresToKg(200, 0.919), 183.8);
  assert.equal(kgToLitres(181.2, 0.906), 200);
});

test("invalid input is refused", () => {
  const ok = { units: 1000, capacityMl: 100, lossPercent: 5 };
  assert.ok(validatePlan(ok));
  for (const bad of [{ units: 0 }, { units: NaN }, { capacityMl: -1 }, { lossPercent: 51 }, { lossPercent: -1 }]) assert.ok(!validatePlan({ ...ok, ...bad }));
});
