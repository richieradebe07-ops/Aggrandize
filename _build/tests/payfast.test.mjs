import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import "../../assets/js/order-core.js";
import { CATALOGUE } from "../cart-catalogue.mjs";
import checkout from "../../api/checkout.js";
import notify from "../../api/payfast-notify.js";
import { payfastAccount } from "../../api/_lib/payfast.js";

const { clean, price } = globalThis.AggrandizeOrder;
const PASSPHRASE = "jt7NOE43FZPn"; // PayFast's published test passphrase
process.env.RESEND_API_KEY = "test";

// Signed the way PayFast's own PHP example does it, separately from our code.
const php = (v) => [...Buffer.from(v)].map((b) => (/[A-Za-z0-9_.-]/.test(String.fromCharCode(b)) ? String.fromCharCode(b) : b === 32 ? "+" : `%${b.toString(16).toUpperCase().padStart(2, "0")}`)).join("");
const sign = (fields) => createHash("md5").update([...Object.entries(fields), ["passphrase", PASSPHRASE]].map(([k, v]) => `${k}=${php(v)}`).join("&")).digest("hex");

const reply = () => ({ status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; }, end() {}, setHeader() {} });

function order(change = {}) {
  const cart = clean({ package: "business", addons: { logo: 1 }, offer: "none" }, CATALOGUE, Date.now());
  const res = reply();
  checkout({
    method: "POST",
    headers: { "x-forwarded-for": String(Math.random()), host: "example.com" },
    body: { cart, total: price(cart, CATALOGUE).total, name: "Zoë O'Neil <b>", email: "client@example.com", notes: "Café (new)!\nLine two", consent: true, ...change },
  }, res);
  return { ...res, deposit: price(cart, CATALOGUE).deposit };
}

function itn(fields, change = {}) {
  const sent = { m_payment_id: fields.m_payment_id, pf_payment_id: "1089250", payment_status: "COMPLETE", item_name: fields.item_name, item_description: fields.item_description, amount_gross: fields.amount, amount_fee: "-4.60", amount_net: "195.40" };
  for (let i = 1; i <= 5; i++) sent[`custom_str${i}`] = fields[`custom_str${i}`] || "";
  Object.assign(sent, { name_first: "Test", name_last: "", email_address: "sbtu01@payfast.io", merchant_id: "10000100" }, change);
  return { ...sent, signature: sign(sent) };
}

async function pay(body, { valid = "VALID", resend = () => Response.json({ id: "x" }) } = {}) {
  const emails = [];
  const asked = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    if (String(url).includes("payfast")) { asked.push([String(url), options.body]); return new Response(valid); }
    emails.push({ ...JSON.parse(options.body), key: new Headers(options.headers).get("Idempotency-Key") });
    return resend();
  };
  const res = reply();
  try { await notify({ method: "POST", headers: {}, body }, res); } finally { globalThis.fetch = realFetch; }
  return { code: res.code, emails, asked };
}

test("checkout returns a correctly signed sandbox form for half the total", () => {
  const { code, body, deposit } = order();
  assert.equal(code, 200);
  assert.equal(body.action, "https://sandbox.payfast.co.za/eng/process");
  assert.equal(body.fields.amount, deposit.toFixed(2));
  const { signature, ...rest } = body.fields;
  assert.equal(signature, sign(rest));
  for (const [k, v] of Object.entries(rest)) if (k.startsWith("custom_str")) assert.ok(v.length <= 255);
});

test("changed total, missing package, consent or email is refused", () => {
  for (const [change, code] of [[{ total: 1 }, 409], [{ cart: {} }, 400], [{ consent: false }, 400], [{ email: "nope" }, 400], [{ company: "bot" }, 400]]) assert.equal(order(change).code, code);
});

test("the longest plain order fits; one that can't fit is refused, not cut", () => {
  const random = Array.from({ length: 500 }, () => String.fromCharCode(33 + Math.floor(Math.random() * 90))).join("");
  assert.equal(order({ notes: random, business: random.slice(0, 100) }).code, 200);
  const huge = Array.from({ length: 500 }, () => String.fromCharCode(0x4e00 + Math.floor(Math.random() * 20000))).join("");
  assert.equal(order({ notes: huge }).code, 400);
});

test("a confirmed payment emails the studio, then the client", async () => {
  const { fields } = order().body;
  const r = await pay(itn(fields));
  assert.equal(r.code, 200);
  assert.equal(r.asked[0][0], "https://sandbox.payfast.co.za/eng/query/validate");
  assert.equal(r.emails.length, 2);
  assert.match(r.emails[0].subject, /^\[TEST\] Deposit paid/);
  assert.ok(r.emails[0].html.includes("Café (new)!<br/>Line two") && !r.emails[0].html.includes("<b>"));
  assert.equal(r.emails[1].to, "client@example.com");
  assert.equal(r.emails[0].key, `${fields.m_payment_id}-studio`);
});

test("forged, underpaid, cancelled or unconfirmed payments email nobody", async () => {
  const { fields } = order().body;
  const good = itn(fields);
  for (const body of [{ ...good, signature: "0".repeat(32) }, { ...good, amount_gross: "5.00" }, itn(fields, { amount_gross: "5.00" }), itn(fields, { m_payment_id: "AW-0" }), itn(fields, { payment_status: "CANCELLED" }), itn(fields, { merchant_id: "1" }), {}]) {
    const r = await pay(body);
    assert.deepEqual([r.code, r.emails.length], [200, 0]);
  }
  assert.equal((await pay(good, { valid: "INVALID" })).emails.length, 0);
});

test("if the studio email fails, PayFast is asked to try again", async () => {
  const r = await pay(itn(order().body.fields), { resend: () => Response.json({ name: "validation_error", message: "no" }, { status: 403 }) });
  assert.equal(r.code, 500);
});

test("the live site uses only the real account and never the test one", () => {
  const live = { VERCEL_ENV: "production", PAYFAST_MERCHANT_ID: "1", PAYFAST_MERCHANT_KEY: "2", PAYFAST_PASSPHRASE: "3" };
  assert.equal(payfastAccount(live).host, "https://www.payfast.co.za");
  assert.equal(payfastAccount({ ...live, PAYFAST_PASSPHRASE: "" }), null);
  assert.ok(payfastAccount({ ...live, VERCEL_ENV: "preview" }).test);
});
