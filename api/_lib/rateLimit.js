// Minimal in-memory, fixed-window rate limiter — enough to blunt a basic
// spam script without an external store. Caveat: a warm serverless instance's
// memory isn't shared across concurrent instances or cold starts, so this
// isn't a hard guarantee under load — it's enough for a low-traffic form.
const hits = new Map();

function sweep(now) {
  for (const [key, entry] of hits) {
    if (now - entry.windowStart > entry.windowMs) hits.delete(key);
  }
}

export function checkRateLimit(key, { limit = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();
  sweep(now);

  const entry = hits.get(key);
  if (!entry || now - entry.windowStart > windowMs) {
    hits.set(key, { count: 1, windowStart: now, windowMs });
    return { allowed: true };
  }

  if (entry.count >= limit) {
    const retryAfterSeconds = Math.ceil((entry.windowStart + windowMs - now) / 1000);
    return { allowed: false, retryAfterSeconds };
  }

  entry.count += 1;
  return { allowed: true };
}
