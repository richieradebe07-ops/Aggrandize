import "../assets/js/order-core.js";
import { CATALOGUE } from "../_build/cart-catalogue.mjs";
import { sendOrderEmails } from "./_lib/orderEmail.js";
import { checkRateLimit } from "./_lib/rateLimit.js";
import { isHoneypotFilled } from "./_lib/honeypot.js";

const { clean, price } = globalThis.AggrandizeOrder;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const line = (value, max) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  const body = req.body || {};
  if (isHoneypotFilled(body.company)) {
    res.status(200).json({ ok: true });
    return;
  }

  const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";
  const rateLimit = checkRateLimit(`order:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!rateLimit.allowed) {
    res.setHeader("Retry-After", String(rateLimit.retryAfterSeconds));
    res.status(429).json({ error: "Too many orders sent. Please try again in a few minutes, or use WhatsApp." });
    return;
  }

  const name = line(body.name, 100);
  const email = line(body.email, 200);
  if (!name) {
    res.status(400).json({ error: "Please fill in your name." });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ error: "Please fill in a valid email address." });
    return;
  }
  if (body.consent !== true) {
    res.status(400).json({ error: "Please agree to the Privacy Policy to send your order." });
    return;
  }

  // The price is always worked out here. The total from the page only tells us
  // whether the client was looking at an out-of-date price.
  const priced = price(clean(body.cart, CATALOGUE, Date.now()), CATALOGUE);
  if (!priced.package) {
    res.status(400).json({ error: "Please choose a package first." });
    return;
  }
  if (body.total !== priced.total) {
    res.status(409).json({ error: "Prices have changed since you opened this page. Please refresh it and check your order." });
    return;
  }

  const sent = await sendOrderEmails({
    priced,
    name,
    email,
    business: line(body.business, 100),
    phone: line(body.phone, 40),
    notes: typeof body.notes === "string" ? body.notes.trim().slice(0, 1500) : "",
  });
  if (!sent) {
    res.status(502).json({ error: "Your order couldn't be sent right now. Your cart is saved, so please use the WhatsApp button or try again." });
    return;
  }
  res.status(200).json({ ok: true });
}
