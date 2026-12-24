import { renderPage } from "../partials/layout.mjs";
import { renderPackageCard, renderMaintenanceCard, renderFaqItem } from "../partials/components.mjs";
import {
  SERVICES,
  PACKAGES,
  ADD_ONS,
  NOT_INCLUDED,
  MAINTENANCE_PLANS,
  MAINTENANCE_NOTE,
  MAINTENANCE_TERMS,
  SMALL_EDIT_DEFINITION,
  COMPANY,
  FAQS,
} from "../data.mjs";

export function buildServicesPage() {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container">
        <p class="eyebrow reveal">Services &amp; Pricing</p>
        <h1 class="text-display mt-2 reveal" data-word-reveal>Straightforward pricing, no surprises.</h1>
        <p class="lede mt-3 max-w-md reveal">Fixed prices. No hourly billing, no hidden costs. Pick a package, or get in touch if you're not sure which one fits.</p>
      </div>
    </section>

    <section class="section" style="padding-top:0;">
      <div class="container">
        <div class="grid grid--3">
          ${SERVICES.map((s) => `<div class="card reveal"><h3 style="font-size:1.1rem;">${s.name}</h3><p class="mt-2 lede">${s.pitch}</p></div>`).join("\n          ")}
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0;">
      <div class="container">
        <h2 class="text-display reveal" style="font-size:1.75rem;">Packages</h2>
        <div class="grid grid--3 mt-4">
          ${PACKAGES.map((p) => renderPackageCard(p)).join("\n          ")}
        </div>

        <div class="mt-6 grid grid--3 reveal">
          <div>
            <p class="footer-heading">Add-ons</p>
            <ul class="footer-list">
              ${ADD_ONS.map((a) => `<li class="addon-row"><span>${a.name}</span><span class="accent" style="font-weight:600;">${a.price}</span><a href="/cart?addon=${a.id}">Add<span class="visually-hidden"> ${a.name} to cart</span></a></li>`).join("\n              ")}
            </ul>
          </div>
          <div>
            <p class="footer-heading">Not included</p>
            <ul class="footer-list">
              ${NOT_INCLUDED.map((n) => `<li>${n}</li>`).join("\n              ")}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--dark" id="maintenance" style="padding-top:5rem;">
      <div class="container" style="position:relative;z-index:1;">
        <p class="eyebrow reveal">Maintenance &amp; Care</p>
        <h2 class="text-display mt-2 reveal" style="font-size:2rem;">Keep it running after launch.</h2>
        <p class="lede mt-3 max-w-md reveal">${MAINTENANCE_TERMS}</p>
        <div class="grid grid--3 mt-5">
          ${MAINTENANCE_PLANS.map(renderMaintenanceCard).join("\n          ")}
        </div>
        <p class="mt-4 reveal" style="font-size:0.9rem;color:var(--muted);">${MAINTENANCE_NOTE}</p>
        <p class="mt-2 reveal" style="font-size:0.85rem;color:var(--muted);max-width:42rem;">${SMALL_EDIT_DEFINITION}</p>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container max-w-md">
        <h2 class="text-display reveal" style="font-size:1.75rem;">Frequently asked</h2>
        <div class="mt-4">
          ${FAQS.map(renderFaqItem).join("\n          ")}
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:0;">
      <div class="container text-center">
        <p class="reveal">Not sure which package fits? <a href="/contact#start" style="text-decoration:underline;">Get in touch</a> — ${COMPANY.responseTime}.</p>
      </div>
    </section>`;

  return {
    outFile: "services.html",
    html: renderPage({
      path: "/services",
      title: "Services & Pricing — Aggrandize Web Co.",
      description: "Fixed-price website packages from R4,000, add-ons, and monthly maintenance plans for small businesses in Pietermaritzburg.",
      main,
    }),
  };
}
