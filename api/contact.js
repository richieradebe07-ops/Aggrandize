import { sendContactNotification } from "./_lib/email.js";
import { checkRateLimit } from "./_lib/rateLimit.js";
import { isHoneypotFilled } from "./_lib/honeypot.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_PACKAGE_INTERESTS = new Set(["starter", "business", "ecommerce", "custom", "unsure"]);
const DEMO_SLUG_RE = /^[a-z0-9-]{1,40}$/;
const VALID_REQUEST_TYPES = new Set(["quote", "mockup"]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  const payload = req.body || {};
  const { name, business, packageInterest, email, phone, projectDetails, requestType, consent, company, demo } = payload;

  if (isHoneypotFilled(company)) {
    res.status(200).json({ ok: true });
    return;
  }

  const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";
  const rateLimit = checkRateLimit(`contact:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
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
  if (!projectDetails || typeof projectDetails !== "string" || !projectDetails.trim()) {
    res.status(400).json({ error: "Project details are required." });
    return;
  }
  if (packageInterest && !VALID_PACKAGE_INTERESTS.has(packageInterest)) {
    res.status(400).json({ error: "Invalid package interest." });
    return;
  }
  if (requestType && !VALID_REQUEST_TYPES.has(requestType)) {
    res.status(400).json({ error: "Invalid request type." });
    return;
  }
  if (consent !== true) {
    res.status(400).json({ error: "You must agree to the Privacy Policy to submit this form." });
    return;
  }

  const result = await sendContactNotification({
    name: name.trim(),
    business: typeof business === "string" ? business.trim() : "",
    packageInterest: typeof packageInterest === "string" ? packageInterest : "unsure",
    email: email.trim(),
    phone: typeof phone === "string" ? phone.trim() : "",
    projectDetails: projectDetails.trim(),
    requestType: VALID_REQUEST_TYPES.has(requestType) ? requestType : "quote",
    demo: typeof demo === "string" && DEMO_SLUG_RE.test(demo) ? demo : "",
    page: req.headers.referer || null,
  });

  if (!result.sent) {
    res.status(502).json({ error: "Could not send your message right now. Please try again, or email us directly." });
    return;
  }

  res.status(200).json({ ok: true });
}
