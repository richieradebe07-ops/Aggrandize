import { renderPage } from "../partials/layout.mjs";
import { DEMOS } from "../demos.mjs";
import { ICON_ARROW } from "../partials/icons.mjs";

export function buildIndustriesHub() {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container">
        <p class="eyebrow reveal">Industries</p>
        <h1 class="text-display mt-2 reveal" data-word-reveal>See what it could look like for your industry.</h1>
        <p class="lede mt-3 max-w-md reveal">These are concept demos — fictional businesses built to show what a site in your industry could look like. They're not live products, and their forms don't submit anywhere.</p>

        <div class="grid grid--3 mt-5">
          ${DEMOS.map(
            (d) => `<a href="${d.externalHref || `/industries/${d.slug}`}" class="demo-tile reveal" style="--demo-rgb:${d.accentRgb};">
            <p class="demo-tile__cat">${d.category}</p>
            <p class="demo-tile__name">${d.name}</p>
            <p class="mt-2" style="font-size:0.85rem;color:var(--muted);">${d.pitch}</p>
          </a>`
          ).join("\n          ")}
        </div>
      </div>
    </section>`;

  return {
    outFile: "industries/index.html",
    html: renderPage({
      path: "/industries",
      title: "Industries — Aggrandize Web Co.",
      description: "Concept website demos across 12 industries — restaurants, trades, salons, professional services and more — showing what a site built for your business could look like.",
      main,
    }),
  };
}

export function buildIndustryDemoPages() {
  return DEMOS.filter((d) => !d.externalHref).map((d) => {
    const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container max-w-md">
        <p class="eyebrow reveal">Industries / ${d.category}</p>
        <div class="demo-hero reveal" style="--demo-rgb:${d.accentRgb};">
          <h1 class="text-display" style="font-size:clamp(2rem,1.5rem + 2vw,2.75rem);">${d.name}</h1>
          <p class="lede mt-3 mx-auto max-w-sm">${d.pitch}</p>
          <span class="concept-note">Concept demo — not a live site, forms don't submit</span>
        </div>

        <ul class="mt-5 reveal" style="display:flex;flex-direction:column;gap:0.75rem;">
          ${d.bullets.map((b) => `<li style="display:flex;gap:0.6rem;"><span class="accent">&check;</span>${b}</li>`).join("\n          ")}
        </ul>

        <div class="demo-mock reveal" style="--demo-rgb:${d.accentRgb};">
          Preview mock for a ${d.name.toLowerCase()} site — built the same way your site would be: fast, mobile-first, and designed around how your customers actually find and contact you.
        </div>

        <div class="mt-5 reveal" style="display:flex;gap:1rem;flex-wrap:wrap;">
          <a href="/contact?package=custom#start" class="btn btn--primary" data-magnetic>Start a project like this<span class="btn__arrow">${ICON_ARROW}</span></a>
          <a href="/industries" class="btn btn--secondary">Back to Industries</a>
        </div>
      </div>
    </section>`;

    return {
      outFile: `industries/${d.slug}/index.html`,
      html: renderPage({
        path: `/industries/${d.slug}`,
        title: `${d.name} Website Concept — Aggrandize Web Co.`,
        description: `A concept website demo for a ${d.name.toLowerCase()} business — ${d.pitch}`,
        main,
      }),
    };
  });
}
