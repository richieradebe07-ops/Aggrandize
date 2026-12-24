import "../assets/js/order-core.js";
import { CATALOGUE } from "../_build/cart-catalogue.mjs";
import { randomBytes } from "node:crypto";
import { buildPayment, payfastAccount } from "./_lib/payfast.js";
import { NOTIFY_EMAIL } from "./_lib/orderEmail.js";
import { checkRateLimit } from "./_lib/rateLimit.js";
import { isHoneypotFilled } from "./_lib/honeypot.js";

const { clean, price, describe } = globalThis.AggrandizeOrder;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const line = (value, max) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "");

const UNAVAILABLE = "Online payment isn't available right now. Your cart is saved, so please use the WhatsApp button instead.";

// Prices the order and hands back a signed PayFast form for the 50% deposit.
// Nothing is emailed here: that happens in payfast-notify.js once it's paid.
export default function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  const body = req.body || {};
  if (isHoneypotFilled(body.company)) {
    res.status(400).json({ error: UNAVAILABLE });
    return;
  }

  const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";
  const rateLimit = checkRateLimit(`checkout:${ip}`, { limit: 10, windowMs: 10 * 60 * 1000 });
  if (!rateLimit.allowed) {
    res.setHeader("Retry-After", String(rateLimit.retryAfterSeconds));
    res.status(429).json({ error: "Too many tries. Please try again in a few minutes, or use WhatsApp." });
    return;
  }

  const name = line(body.name, 100);
  const email = line(body.email, 100);
  if (!name) {
    res.status(400).json({ error: "Please fill in your name." });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ error: "Please fill in a valid email address." });
    return;
  }
  if (body.consent !== true) {
    res.status(400).json({ error: "Please agree to the Terms and the Privacy Policy first." });
    return;
  }

  // The price is always worked out here. The total from the page only tells us
  // whether the client was looking at an out-of-date price.
  const now = Date.now();
  const cart = clean(body.cart, CATALOGUE, now);
  const priced = price(cart, CATALOGUE);
  if (!priced.package) {
    res.status(400).json({ error: "Please choose a package first." });
    return;
  }
  if (body.total !== priced.total) {
    res.status(409).json({ error: "Prices have changed since you opened this page. Please refresh it and check your order." });
    return;
  }

  const account = payfastAccount();
  if (!account) {
    console.error("PAYFAST_MERCHANT_ID, PAYFAST_MERCHANT_KEY and PAYFAST_PASSPHRASE must all be set to take payments.");
    res.status(503).json({ error: UNAVAILABLE });
    return;
  }

  const site = `${req.headers["x-forwarded-proto"] || "https"}://${req.headers.host}`;
  // Vercel's own login page would stop PayFast reaching a protected preview.
  const bypass = account.test && process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  const reference = `AW-${randomBytes(5).toString("hex").toUpperCase()}`;
  const [firstName, ...rest] = name.split(" ");
  const payment = buildPayment({
    account,
    reference,
    amount: priced.deposit,
    itemName: `50% deposit: ${priced.package.name}`,
    itemDescription: describe(priced).join("; "),
    firstName,
    lastName: rest.join(" "),
    email,
    order: {
      cart,
      at: now,
      name,
      email,
      business: line(body.business, 100),
      phone: line(body.phone, 40),
      notes: typeof body.notes === "string" ? body.notes.trim().slice(0, 500) : "",
    },
    urls: {
      return: `${site}/cart?paid=${reference}`,
      cancel: `${site}/cart?cancelled=1`,
      notify: `${site}/api/payfast-notify${bypass ? `?x-vercel-protection-bypass=${bypass}` : ""}`,
    },
    notifyEmail: NOTIFY_EMAIL,
  });
  if (!payment) {
    res.status(400).json({ error: "Your notes are too long to send with the payment. Please shorten them." });
    return;
  }
  res.status(200).json(payment);
}
