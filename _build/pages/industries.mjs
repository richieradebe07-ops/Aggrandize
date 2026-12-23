import { renderPage } from "../partials/layout.mjs";
import { DEMOS } from "../demos.mjs";
import { PHOTOS } from "../demo-sites/_photos.mjs";
import { renderDemoTile } from "../partials/components.mjs";
import { renderDemo } from "../demo-sites/_shell.mjs";

const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function buildIndustriesHub() {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container">
        <h1 class="text-display reveal" data-word-reveal>Try a site for your industry.</h1>
        <p class="lede mt-3 max-w-md reveal">Twelve working demos, ready to open now. Type your business name into any of them to see it on the page, then book, order or ask for a quote the way your customers would.</p>

        <div class="grid grid--3 mt-5">
          ${DEMOS.map((d) => renderDemoTile(d)).join("\n          ")}
        </div>
        <p class="mt-4 reveal" style="font-size:0.875rem;color:var(--muted);">These are concept demos for made-up businesses, not client sites. Nothing you type into them is sent. <a href="/industries/photo-credits" style="text-decoration:underline;">Photo credits</a></p>
      </div>
    </section>`;

  return {
    outFile: "industries/index.html",
    html: renderPage({
      path: "/industries",
      title: "Website Demos for 12 Industries — Aggrandize Web Co.",
      description: "Open a working website demo for your industry, from restaurants and salons to trades, guesthouses and online stores. No sign-up and no call needed.",
      main,
    }),
  };
}

/* The 12 working demos. Each has its own file in _build/demo-sites. */
const sites = Object.fromEntries(
  await Promise.all(DEMOS.map(async (d) => [d.slug, (await import(`../demo-sites/${d.slug}.mjs`)).default]))
);

export function buildIndustryDemoPages() {
  return DEMOS.map((d) => renderDemo(d, sites[d.slug]));
}

export function buildPhotoCredits() {
  const name = Object.fromEntries(DEMOS.map((d) => [d.slug, d.name]));
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container max-w-lg">
        <h1 class="text-display reveal">Photo credits</h1>
        <p class="lede mt-3 reveal">The industry demos use photos shared on Flickr under a Creative Commons licence, resized and cropped. Thank you to the people who took them.</p>
        <ul class="mt-4 credits">
          ${PHOTOS.map((p) => `<li>${name[p.demo]}: <a href="${p.page}" target="_blank" rel="noopener">${esc(p.title)}</a>${p.by ? ` by ${esc(p.by)}` : ""}, ${p.licenceUrl ? `<a href="${p.licenceUrl}" target="_blank" rel="noopener">${p.licence}</a>` : p.licence}</li>`).join("\n          ")}
        </ul>
      </div>
    </section>`;
  return {
    outFile: "industries/photo-credits.html",
    html: renderPage({ path: "/industries/photo-credits", title: "Photo Credits — Aggrandize Web Co.", description: "Credits for the photos used in the industry demos.", main }),
  };
}
