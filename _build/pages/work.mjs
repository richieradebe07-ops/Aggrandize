import { renderPage } from "../partials/layout.mjs";
import { WORK } from "../data.mjs";
import { ICON_ARROW } from "../partials/icons.mjs";

export function buildOkuhlePage() {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container max-w-md">
        <p class="eyebrow reveal">Work / Live Client</p>
        <h1 class="text-display mt-2 reveal" data-word-reveal>OKUHLE</h1>
        <p class="lede mt-3 reveal">A live client site, designed and built from the ground up — not a template, not a demo.</p>

        <div class="work-tile mt-5 reveal">
          <div class="work-tile__visual">
            <img src="${WORK.okuhle.image}" alt="Screenshot of the OKUHLE website" loading="lazy" />
          </div>
        </div>

        <div class="mt-5 reveal" style="display:flex;gap:1rem;flex-wrap:wrap;">
          <a href="${WORK.okuhle.url}" target="_blank" rel="noopener" class="btn btn--primary" data-magnetic>Visit the live site<span class="btn__arrow">${ICON_ARROW}</span></a>
          <a href="/contact#start" class="btn btn--secondary">Start a project like this</a>
        </div>
      </div>
    </section>`;

  return {
    outFile: "work/okuhle/index.html",
    html: renderPage({
      path: "/work/okuhle",
      title: "OKUHLE — Case Study — Aggrandize Web Co.",
      description: "OKUHLE: a live client website designed and built by Aggrandize Web Co., from the ground up.",
      main,
    }),
  };
}

export function buildHearthAndCrumbPage() {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container max-w-md">
        <p class="eyebrow reveal">Work / Demo</p>
        <h1 class="text-display mt-2 reveal" data-word-reveal>Hearth &amp; Crumb</h1>
        <p class="lede mt-3 reveal">A home bakery concept — built to show what a visual, gallery-led food site looks like. This is a demo, not a client, and its order form doesn't submit anywhere.</p>

        <div class="work-tile mt-5 reveal">
          <div class="work-tile__visual">
            <img src="${WORK.hearthAndCrumb.image}" alt="Screenshot of the Hearth &amp; Crumb demo site" loading="lazy" />
          </div>
        </div>

        <ul class="mt-5 reveal" style="display:flex;flex-direction:column;gap:0.75rem;">
          <li style="display:flex;gap:0.6rem;"><span class="accent">&check;</span>Menu with prices, front and centre</li>
          <li style="display:flex;gap:0.6rem;"><span class="accent">&check;</span>Gallery that sells the food itself</li>
          <li style="display:flex;gap:0.6rem;"><span class="accent">&check;</span>One-tap WhatsApp ordering flow</li>
        </ul>

        <div class="mt-5 reveal" style="display:flex;gap:1rem;flex-wrap:wrap;">
          <a href="/contact?package=custom#start" class="btn btn--primary" data-magnetic>Start a project like this<span class="btn__arrow">${ICON_ARROW}</span></a>
          <a href="/industries" class="btn btn--secondary">See more industries</a>
        </div>
      </div>
    </section>`;

  return {
    outFile: "work/hearth-and-crumb/index.html",
    html: renderPage({
      path: "/work/hearth-and-crumb",
      title: "Hearth & Crumb — Demo — Aggrandize Web Co.",
      description: "Hearth & Crumb: a home bakery concept demo by Aggrandize Web Co., showing a visual, gallery-led food website.",
      main,
    }),
  };
}
