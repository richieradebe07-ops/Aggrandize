import test from "node:test";
import assert from "node:assert/strict";
import "../../assets/js/order-core.js";
import { CATALOGUE } from "../cart-catalogue.mjs";

const { clean, price, money } = globalThis.AggrandizeOrder;
// Fixed prices, so changing a real price doesn't break the rules being tested.
const SHOP = {
  packages: [{ id: "business", name: "Business Site", price: 8500 }],
  addons: [
    { id: "logo", name: "Logo", price: 1000, max: 1 },
    { id: "extra-page", name: "Extra Page", price: 650, max: 10 },
  ],
  plans: [{ id: "basic", name: "Basic", price: 250 }],
  offerEndsAt: 1000,
};
const total = (raw, now = 0) => price(clean(raw, SHOP, now), SHOP).total;

test("every catalogue price is a real amount and the offer date is readable", () => {
  for (const item of [...CATALOGUE.packages, ...CATALOGUE.addons, ...CATALOGUE.plans]) assert.ok(item.price > 0 && item.id, item.name);
  assert.ok(CATALOGUE.offerEndsAt === null || Number.isFinite(CATALOGUE.offerEndsAt));
});

test("offer: 15% comes off the package only, or the dearest add-on is free", () => {
  assert.equal(total({ package: "business", addons: { logo: 1 }, offer: "discount" }), 8500 + 1000 - 1275);
  assert.equal(total({ package: "business", addons: { logo: 1, "extra-page": 3 }, offer: "addon" }), 8500 + 1950);
  assert.equal(total({ package: "business", offer: "addon" }), 8500);
});

test("offer stops after its end date", () => {
  assert.equal(total({ package: "business", offer: "discount" }, 1001), 8500);
});

test("made-up items and silly quantities are dropped", () => {
  assert.deepEqual(clean({ package: "free", addons: { logo: 9, "extra-page": -2, hack: 1 }, plan: "x" }, SHOP, 0).addons, { logo: 1 });
  assert.equal(clean({ package: "free" }, SHOP, 0).package, null);
  assert.equal(clean("junk", SHOP, 0).package, null);
});

test("care plan is kept out of the once-off total; a year costs 11 months", () => {
  const p = price(clean({ package: "business", plan: "basic", billing: "yearly", offer: "none" }, SHOP, 0), SHOP);
  assert.equal(p.total, 8500);
  assert.equal(p.plan.amount, 2750);
});

test("money", () => {
  assert.deepEqual([650, 18000, 3937.5, -1275].map(money), ["R650", "R18,000", "R3,937.50", "-R1,275"]);
});
