import test from "node:test";
import assert from "node:assert/strict";
import "../../assets/js/order-core.js";
import { CATALOGUE } from "../cart-catalogue.mjs";
import handler from "../../api/order.js";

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

/* ---- /api/order, with Resend's network call replaced ---- */
async function post(change = {}, resend = () => Response.json({ id: "x" })) {
  const cart = clean({ package: "business", offer: "discount" }, CATALOGUE, Date.now());
  const emails = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (_url, options) => { emails.push(JSON.parse(options.body)); return resend(); };
  process.env.RESEND_API_KEY = "test";
  const res = { status(code) { this.code = code; return this; }, json(body) { this.body = body; }, setHeader() {} };
  try {
    await handler({
      method: "POST",
      headers: { "x-forwarded-for": String(Math.random()) },
      body: { cart, total: price(cart, CATALOGUE).total, name: "Test <b>", email: "client@example.com", consent: true, ...change },
    }, res);
  } finally { globalThis.fetch = realFetch; }
  return { ...res, emails };
}

test("a good order emails the studio first, then the client", async () => {
  const r = await post();
  assert.equal(r.code, 200);
  assert.equal(r.emails.length, 2);
  assert.equal(r.emails[0].reply_to, "client@example.com");
  assert.equal(r.emails[1].to, "client@example.com");
  assert.ok(!r.emails[0].html.includes("<b>"));
});

test("a changed total, missing package or missing consent sends nothing", async () => {
  for (const [change, code] of [[{ total: 1 }, 409], [{ cart: {} }, 400], [{ consent: false }, 400], [{ email: "nope" }, 400]]) {
    const r = await post(change);
    assert.equal(r.code, code);
    assert.equal(r.emails.length, 0);
  }
});

test("a refused email is reported as not sent", async () => {
  const r = await post({}, () => Response.json({ name: "validation_error", message: "no" }, { status: 403 }));
  assert.equal(r.code, 502);
});
