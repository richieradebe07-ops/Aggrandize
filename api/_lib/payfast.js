// PayFast: the signed payment form, and the checks on the payment notification
// (ITN) it sends back. Rules: https://developers.payfast.co.za/docs
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { deflateRawSync, inflateRawSync } from "node:zlib";

// A test account PayFast publishes in its help centre (article 149). The one in
// its developer docs, 10000100, rejects signatures made with its own passphrase.
// No real money can move through either.
const SANDBOX = { host: "https://sandbox.payfast.co.za", id: "10004002", key: "q1cd2rdny4a53", passphrase: "payfast", test: true };

// Only the live site uses the real account, and it never falls back to the
// test one: without its settings, online payment is simply unavailable.
export function payfastAccount(env = process.env) {
  if (env.VERCEL_ENV !== "production") return SANDBOX;
  const [id, key, passphrase] = [env.PAYFAST_MERCHANT_ID, env.PAYFAST_MERCHANT_KEY, env.PAYFAST_PASSPHRASE].map((v) => v?.trim());
  if (!id || !key || !passphrase) return null;
  return { host: "https://www.payfast.co.za", id, key, passphrase, test: false };
}

// PHP's urlencode, which PayFast signs with: "+" for spaces, upper-case hex.
const encode = (value) =>
  encodeURIComponent(value).replace(/%20/g, "+").replace(/[!'()*~]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

const toQuery = (pairs) => pairs.map(([k, v]) => `${k}=${encode(v)}`).join("&");

const md5 = (query, passphrase) => createHash("md5").update(`${query}&passphrase=${encode(passphrase)}`).digest("hex");

const same = (a, b) => {
  const [x, y] = [Buffer.from(a), Buffer.from(b)];
  return x.length === y.length && timingSafeEqual(x, y);
};

/* There is no database, so the order travels with the payment: packed into
   PayFast's five 255-character pass-through fields, with our own seal over the
   order, its reference and the amount. */
const FIELD = 255;
const seal = (account, reference, amount, packed) =>
  createHmac("sha256", account.passphrase).update(`${reference}|${amount}|${packed}`).digest("base64url");

// `fields` must stay in the order PayFast documents them, or the signature fails.
// Returns null if the order is too long to travel with the payment.
export function buildPayment({ account, reference, amount, itemName, itemDescription, firstName, lastName, email, order, urls, notifyEmail }) {
  const total = amount.toFixed(2);
  const packed = deflateRawSync(JSON.stringify(order)).toString("base64url");
  const parts = `${seal(account, reference, total, packed)}.${packed}`.match(new RegExp(`.{1,${FIELD}}`, "g"));
  if (parts.length > 5) return null;
  const pairs = [
    ["merchant_id", account.id],
    ["merchant_key", account.key],
    ["return_url", urls.return],
    ["cancel_url", urls.cancel],
    ["notify_url", urls.notify],
    ["name_first", firstName],
    ["name_last", lastName],
    ["email_address", email],
    ["m_payment_id", reference],
    ["amount", total],
    ["item_name", itemName.slice(0, 100)],
    ["item_description", itemDescription.slice(0, FIELD)],
    ...parts.map((part, i) => [`custom_str${i + 1}`, part]),
    ["email_confirmation", "1"],
    ["confirmation_address", notifyEmail],
  ]
    .map(([k, v]) => [k, String(v).trim()])
    .filter(([, v]) => v);
  return {
    action: `${account.host}/eng/process`,
    fields: Object.fromEntries([...pairs, ["signature", md5(toQuery(pairs), account.passphrase)]]),
  };
}

// Returns { order, reference, paid, fee, net, paymentId } for a genuine, complete
// payment, or { problem } otherwise. Throws if PayFast can't be reached.
export async function readNotification(body, account) {
  const pairs = [];
  for (const [k, v] of Object.entries(body)) {
    if (k === "signature") break;
    pairs.push([k, String(v)]);
  }
  const query = toQuery(pairs);
  if (!same(md5(query, account.passphrase), String(body.signature || ""))) return { problem: "bad signature" };
  if (body.merchant_id !== account.id) return { problem: "another merchant's payment" };
  if (body.payment_status !== "COMPLETE") return { problem: `status ${body.payment_status}` };

  // The seal covers the amount asked for, so an underpaid order fails here.
  const paid = Number(body.amount_gross).toFixed(2);
  const [mark, packed = ""] = [1, 2, 3, 4, 5].map((i) => body[`custom_str${i}`] || "").join("").split(".");
  if (!same(seal(account, body.m_payment_id, paid, packed), mark)) return { problem: "order or amount doesn't match" };

  // Asking PayFast itself is what proves where the message came from. Its IP
  // addresses aren't checked as well, because that list changes without notice.
  const res = await fetch(`${account.host}/eng/query/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: query,
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`PayFast validation answered ${res.status}`);
  if ((await res.text()).trim() !== "VALID") return { problem: "PayFast did not confirm it" };

  return {
    order: JSON.parse(inflateRawSync(Buffer.from(packed, "base64url")).toString()),
    reference: body.m_payment_id,
    paymentId: body.pf_payment_id,
    paid: Number(paid),
    fee: Math.abs(Number(body.amount_fee) || 0),
    net: Number(body.amount_net) || 0,
  };
}
