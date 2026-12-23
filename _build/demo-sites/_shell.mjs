// Wraps one demo site: its own fonts, colours and layout, plus the slim
// Aggrandize bar on top and the "get one like this" band at the end.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, COMPANY } from "../data.mjs";
import { PHOTOS } from "./_photos.mjs";
import { asset } from "../partials/asset.mjs";
import { renderAnalytics } from "../partials/analytics.mjs";
import { whatsappUrl } from "../partials/whatsapp.mjs";
import { ICON_WHATSAPP } from "../partials/icons.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/* A photo in two widths. Pass hero:true for the one photo above the fold. */
export function img(file, alt, { hero = false, sizes = "(max-width: 700px) 100vw, 50vw", cls = "" } = {}) {
  const large = `/assets/demos/img/${file}.webp`;
  const small = `/assets/demos/img/${file}-s.webp`;
  if (!existsSync(join(ROOT, large))) throw new Error(`Missing photo: ${large}`);
  const photo = PHOTOS.find((p) => p.file === file);
  if (!photo) throw new Error(`No credit for photo "${file}" in _photos.mjs`);
  const loading = hero ? `fetchpriority="high"` : `loading="lazy" decoding="async"`;
  return `<img src="${asset(small)}" srcset="${asset(small)} 560w, ${asset(large)} ${photo.width}w" sizes="${sizes}" alt="${alt}" ${loading}${cls ? ` class="${cls}"` : ""} />`;
}

export const rand = (n) => "R" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/* Day and time picker. The days are filled in from today by demo.js. */
export function slots({ closed = "0", times, label = "Pick a day and time" }) {
  return `<fieldset class="slots" data-slots data-closed="${closed}" data-times="${times.join(",")}">
    <legend>${label}</legend>
    <div class="slots__days" data-days></div>
    <p class="slots__hint" data-slot-hint>Choose a day to see open times.</p>
    <div class="slots__times" data-times-out></div>
  </fieldset>`;
}

export function renderDemo(meta, site) {
  const path = `/industries/${meta.slug}`;
  const title = `${meta.name} Website Demo — Aggrandize Web Co.`;
  const description = `Try a working ${meta.name.toLowerCase()} website demo. ${meta.pitch}`;
  const contact = `/contact?demo=${meta.slug}&package=${meta.package || "custom"}#start`;
  const waText = `Hi Aggrandize, I want a website like your ${meta.name} demo.`;
  const wa = `href="${whatsappUrl(waText)}" target="_blank" rel="noopener" data-wa="${waText}"`;

  return {
    outFile: `industries/${meta.slug}/index.html`,
    html: `<!DOCTYPE html>
<html lang="en-ZA">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${SITE_URL}${path}" />
  <meta name="theme-color" content="#0B0B0C" />
  <link rel="icon" type="image/svg+xml" href="${asset("/assets/img/favicon.svg")}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${SITE_URL}${path}" />
  <meta property="og:image" content="${SITE_URL}${asset(`/assets/demos/img/og-${meta.slug}.jpg`, { optional: true }) || asset("/assets/img/og-image.jpg")}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600&${site.fonts}&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${asset("/assets/demos/demo.css")}" />
  <style>${site.css}</style>
</head>
<body data-demo="${meta.slug}" data-biz-default="${site.biz}">
  <a href="#main" class="skip">Skip to content</a>
  <div class="agz-bar">
    <a href="/industries" class="agz-bar__back">&larr; All demos</a>
    <span class="agz-bar__note">Concept demo<span class="agz-wide">: ${site.biz} is not a real business</span></span>
    <a ${wa} class="agz-bar__cta">${ICON_WHATSAPP}I want one like this</a>
  </div>
  <form class="agz-name" data-name-form>
    <label for="agz-name">See it with your name</label>
    <input id="agz-name" name="name" type="text" maxlength="40" autocomplete="organization" placeholder="Your business name" />
    <button type="submit">Show me</button>
    <button type="button" data-name-share hidden>Copy link</button>
  </form>
${site.body.replace(/data-lb="([^"]+)"/g, (_, f) => `data-lb="${asset(f)}"`)}
  <aside class="agz-end" aria-labelledby="agz-end-title">
    <div>
      <p class="agz-end__small">You've been looking at a concept demo by ${COMPANY.tradingName}</p>
      <h2 id="agz-end-title">Want this for <span data-biz-or="your business">your business</span>?</h2>
      <p>Everything here is a starting point. Your site gets your photos, your prices and a design of its own. Sites start at R4,000 once-off, and you get a fixed quote before any work begins.</p>
      <p class="agz-end__links"><a ${wa} class="agz-end__cta">${ICON_WHATSAPP}I want one like this</a><a href="${contact}" data-contact>Ask for a quote by email</a><a href="/industries">Try another industry</a><a href="/services">See packages and prices</a></p>
      <p class="agz-end__fine">The business, people and prices on this page are made up. Nothing you type into the demo is sent or saved by us. Photos are free-to-use images, not our clients. <a href="/industries/photo-credits">Photo credits</a></p>
    </div>
  </aside>
  <dialog class="dlg" id="result" closedby="any" aria-labelledby="result-title">
    <h1 id="result-title" data-result-title></h1>
    <p data-result-lead></p>
    <dl data-result-list></dl>
    <p class="dlg__fine">This is a demo, so nothing was sent. On your own site this would land in your inbox or on your WhatsApp.</p>
    <form method="dialog"><button class="btn" autofocus>Back to the demo</button></form>
  </dialog>
  <script src="${asset("/assets/demos/demo.js")}" defer></script>
  ${renderAnalytics()}
</body>
</html>
`,
  };
}
