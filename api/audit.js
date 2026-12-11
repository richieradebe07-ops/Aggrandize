import { sendAuditNotification } from "./_lib/email.js";
import { checkRateLimit } from "./_lib/rateLimit.js";
import { isHoneypotFilled } from "./_lib/honeypot.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/.+\..+/i;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  const payload = req.body || {};
  const { name, email, phone, business, websiteUrl, company } = payload;

  if (isHoneypotFilled(company)) {
    res.status(200).json({ ok: true });
    return;
  }

  const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";
  const rateLimit = checkRateLimit(`audit:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!rateLimit.allowed) {
    res.setHeader("Retry-After", String(rateLimit.retryAfterSeconds));
    res.status(429).json({ error: "Too many requests. Please try again shortly." });
    return;
  }

  if (!name || typeof name !== "string" || !name.trim()) {
    res.status(400).json({ error: "Name is required." });
    return;
  }
  if (!email || typeof email !== "string" || !EMAIL_RE.test(email.trim())) {
    res.status(400).json({ error: "A valid email is required." });
    return;
  }
  if (!websiteUrl || typeof websiteUrl !== "string" || !URL_RE.test(websiteUrl.trim())) {
    res.status(400).json({ error: "A valid website URL is required." });
    return;
  }

  const result = await sendAuditNotification({
    name: name.trim(),
    email: email.trim(),
    phone: typeof phone === "string" ? phone.trim() : "",
    business: typeof business === "string" ? business.trim() : "",
    websiteUrl: websiteUrl.trim(),
    page: req.headers.referer || null,
  });

  if (!result.sent) {
    res.status(502).json({ error: "Could not send your request right now. Please try again, or email us directly." });
    return;
  }

  res.status(200).json({ ok: true });
}
