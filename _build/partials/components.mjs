import { asset } from "./asset.mjs";

import { ICON_ARROW } from "./icons.mjs";

export function renderPackageCard(pkg) {
  return `<article class="card ${pkg.featured ? "card--highlight" : ""} reveal">
          ${pkg.featured ? `<span class="badge">Most Popular</span>` : ""}
          <h3 class="mt-2" style="font-size:1.4rem;">${pkg.name}</h3>
          <p class="mt-1 price" style="font-size:2.4rem;">${pkg.price}${pkg.priceNote ? ` <span style="font-family:var(--font-body);font-size:0.9rem;font-weight:500;color:var(--muted);">${pkg.priceNote}</span>` : ""}</p>
          <p class="mt-1" style="font-size:0.85rem;color:var(--accent);font-weight:600;">${pkg.delivery} delivery</p>
          <p class="mt-3 lede">${pkg.description}</p>
          <ul class="mt-3" style="display:flex;flex-direction:column;gap:0.6rem;font-size:0.9rem;">
            ${pkg.features.map((f) => `<li style="display:flex;gap:0.5rem;"><span class="accent">&check;</span>${f}</li>`).join("\n            ")}
          </ul>
          <a href="/cart?package=${pkg.id}" class="btn btn--secondary mt-4" style="width:100%;">Add to cart<span class="visually-hidden">: ${pkg.name}</span></a>
        </article>`;
}

export function renderMaintenanceCard(plan) {
  return `<article class="card ${plan.featured ? "card--highlight" : ""} reveal">
          <h3 style="font-size:1.2rem;">${plan.name}</h3>
          <p class="mt-1 price" style="font-size:2.1rem;">${plan.price}<span style="font-family:var(--font-body);font-size:0.9rem;font-weight:500;color:var(--muted);">${plan.period}</span></p>
          <ul class="mt-3" style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.875rem;">
            ${plan.features.map((f) => `<li style="display:flex;gap:0.5rem;"><span class="accent">&check;</span>${f}</li>`).join("\n            ")}
          </ul>
          <a href="/cart?plan=${plan.id}" class="btn btn--secondary mt-4" style="width:100%;">Add to cart<span class="visually-hidden">: ${plan.name} care plan</span></a>
        </article>`;
}

export function renderFaqItem(f) {
  return `<div class="faq-item reveal">
            <button type="button" class="faq-item__head">
              <span>${f.question}</span>
              <span class="faq-item__toggle">${ICON_ARROW}</span>
            </button>
            <div class="faq-item__body">
              <div class="faq-item__body-inner"><p>${f.answer}</p></div>
            </div>
          </div>`;
}

/* A client's own words. Renders nothing until a real quote is in data.mjs. */
export function renderTestimonial(item) {
  if (!item.testimonial) return "";
  const { quote, author } = item.testimonial;
  return `<figure class="testimonial reveal">
          <blockquote>&ldquo;${quote}&rdquo;</blockquote>
          <figcaption>${author}, <a href="/work/${item.slug}">${item.name}</a></figcaption>
        </figure>`;
}

/* Link to a working industry demo, with a picture of it. */
export function renderDemoTile(d, { heading = "h2" } = {}) {
  return `<a href="/industries/${d.slug}" class="demo-tile reveal">
            <img src="${asset(`/assets/demos/img/og-${d.slug}.jpg`)}" width="1200" height="630" alt="" loading="lazy" />
            <span class="demo-tile__body">
              <${heading} class="demo-tile__name">${d.name}</${heading}>
              <span class="demo-tile__pitch">${d.pitch}</span>
              <span class="demo-tile__open">Open the demo</span>
            </span>
          </a>`;
}
