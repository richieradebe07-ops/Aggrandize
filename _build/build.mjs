// Local, dev-only static site generator. Run with `node _build/build.mjs`.
// Produces plain .html files at the repo root — the deployed site has no
// build step; Vercel just serves these files as-is. This script exists so
// the shared header/footer/theme markup isn't copy-pasted across ~20 pages.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildHomePage } from "./pages/home.mjs";
import { buildServicesPage } from "./pages/services.mjs";
import { buildComparePage } from "./pages/compare.mjs";
import { buildAuditPage } from "./pages/audit.mjs";
import { buildContactPage } from "./pages/contact.mjs";
import { buildCartPage } from "./pages/cart.mjs";
import { buildIndustriesHub, buildIndustryDemoPages, buildPhotoCredits } from "./pages/industries.mjs";
import { buildWorkPages } from "./pages/work.mjs";
import { buildLegalPages } from "./pages/legal.mjs";
import { SITE_URL } from "./data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const pages = [
  buildHomePage(),
  buildServicesPage(),
  buildComparePage(),
  buildAuditPage(),
  buildContactPage(),
  buildCartPage(),
  buildIndustriesHub(),
  ...buildIndustryDemoPages(),
  buildPhotoCredits(),
  ...buildWorkPages(),
  ...buildLegalPages(),
];

for (const page of pages) {
  const outPath = join(ROOT, page.outFile);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, page.html, "utf8");
  console.log("wrote", page.outFile);
}

function outFileToUrlPath(outFile) {
  if (outFile === "index.html") return "/";
  if (outFile.endsWith("/index.html")) return "/" + outFile.slice(0, -"/index.html".length);
  return "/" + outFile.slice(0, -".html".length);
}

const urlPaths = pages.map((p) => outFileToUrlPath(p.outFile));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlPaths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(join(ROOT, "sitemap.xml"), sitemap, "utf8");
console.log("wrote sitemap.xml");

console.log(`\nDone — ${pages.length} pages written.`);
