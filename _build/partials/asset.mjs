// /assets is served with a one-year immutable cache (see vercel.json), so
// anything that changes needs a new URL or returning visitors keep the old one.
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export function asset(path, { optional = false } = {}) {
  const file = join(ROOT, path);
  if (optional && !existsSync(file)) return "";
  const hash = createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 8);
  return `${path}?v=${hash}`;
}
