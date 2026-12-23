import { renderPage } from "../partials/layout.mjs";
import { PORTFOLIO } from "../data.mjs";
import { ICON_ARROW } from "../partials/icons.mjs";
import { asset } from "../partials/asset.mjs";
import { renderTestimonial } from "../partials/components.mjs";

function buildCaseStudyPage(item) {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container max-w-md">
        <p class="eyebrow reveal">Work / Live Client</p>
        <h1 class="text-display mt-2 reveal" data-word-reveal>${item.name}</h1>
        <p class="lede mt-3 reveal">A live client site, designed and built from the ground up — not a template, not a demo.</p>

        <div class="work-tile mt-5 reveal">
          <div class="work-tile__visual">
            <img src="${asset(item.image)}" width="1280" height="750" alt="Screenshot of the ${item.name} website" loading="lazy" />
          </div>
        </div>

        ${renderTestimonial(item)}

        <div class="mt-5 reveal" style="display:flex;gap:1rem;flex-wrap:wrap;">
          <a href="${item.url}" target="_blank" rel="noopener" class="btn btn--primary" data-magnetic>Visit the live site<span class="btn__arrow">${ICON_ARROW}</span></a>
          <a href="/contact#start" class="btn btn--secondary">Start a project like this</a>
        </div>
      </div>
    </section>`;

  return {
    outFile: `work/${item.slug}/index.html`,
    html: renderPage({
      path: `/work/${item.slug}`,
      title: `${item.name} — Case Study — Aggrandize Web Co.`,
      description: `${item.name}: a live client website designed and built by Aggrandize Web Co., from the ground up.`,
      main,
    }),
  };
}

export function buildWorkPages() {
  return PORTFOLIO.map(buildCaseStudyPage);
}
