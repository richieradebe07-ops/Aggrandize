// /assets is served with a one-year immutable cache (see vercel.json), so
// anything that changes needs a new URL or returning visitors keep the old one.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

export function asset(path) {
  const hash = createHash("sha256").update(readFileSync(join(ROOT, path))).digest("hex").slice(0, 8);
  return `${path}?v=${hash}`;
}
