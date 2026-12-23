import { renderPage } from "../partials/layout.mjs";
import {
  ICON_ARROW,
  ICON_HOME,
  ICON_GRID,
  ICON_BROWSER,
  ICON_STEPS,
  ICON_CHAT,
  ICON_TAG,
  ICON_CLOCK,
  ICON_PERSON,
  ICON_LEFT,
  ICON_RIGHT,
  ICON_WHATSAPP,
} from "../partials/icons.mjs";
import { asset } from "../partials/asset.mjs";
import { renderWhatsAppRow, whatsappUrl } from "../partials/whatsapp.mjs";
import { renderPackageCard, renderMaintenanceCard, renderFaqItem, renderTestimonial } from "../partials/components.mjs";
import {
  COMPANY,
  FOUNDER,
  SELLING_POINTS,
  PACKAGES,
  ADD_ONS,
  MAINTENANCE_PLANS,
  MAINTENANCE_NOTE,
  PROCESS_STEPS,
  WHY_CHOOSE_US,
  PORTFOLIO,
  HOME_FAQS,
} from "../data.mjs";
import { DEMOS } from "../demos.mjs";

const FEATURE_NOTES = ["Mobile-first", "Fast-loading", "No hand-offs", "No lock-in"];

const FACTS = [
  { icon: ICON_TAG, value: PACKAGES[0].price, label: "Starter site, once-off" },
  { icon: ICON_CLOCK, value: PACKAGES[0].delivery, label: "Starter site delivery" },
  { icon: ICON_PERSON, value: "1 person", label: "From start to finish" },
];

const RAIL_LINKS = [
  { label: "Home", href: "#main", icon: ICON_HOME },
  { label: "Services", href: "#services", icon: ICON_GRID },
  { label: "Work", href: "#work", icon: ICON_BROWSER },
  { label: "Approach", href: "#approach", icon: ICON_STEPS },
  { label: "Contact", href: "#contact", icon: ICON_CHAT },
];

function renderHero() {
  const words = COMPANY.heroHeadline.split(" ");
  const lastWord = words.pop();

  const slides = PORTFOLIO.map(
    (item, i) => `<div class="featured__slide" data-slide${i === 0 ? "" : " hidden"}>
            <div class="featured__visual"><img src="${asset(item.image)}" alt="" /></div>
            <div class="featured__body">
              <p class="featured__label">Featured project</p>
              <h2 class="featured__name">${item.name}</h2>
              <p class="featured__text">${item.tagline}</p>
              <a href="/work/${item.slug}" class="featured__link">View project<span class="visually-hidden">: ${item.name}</span></a>
            </div>
          </div>`
  ).join("\n          ");

  return `    <section class="stage" id="top">
      <img class="stage__photo" src="${asset("/assets/img/hero-desk.webp")}" alt="" width="1840" height="1031" fetchpriority="high" />
      <div class="stage__contours contours" aria-hidden="true"><canvas data-contours></canvas></div>

      <nav class="stage__rail glass" aria-label="On this page">
        ${RAIL_LINKS.map((l, i) => `<a href="${l.href}" class="rail__link${i === 0 ? " is-active" : ""}" aria-label="${l.label}">${l.icon}<span class="rail__tip" aria-hidden="true">${l.label}</span></a>`).join("\n        ")}
        <a href="#about" class="rail__link" aria-label="About the founder"><img src="${FOUNDER.photo}" alt="" /><span class="rail__tip" aria-hidden="true">About the founder</span></a>
      </nav>

      <ul class="stage__notes glass">
        ${FEATURE_NOTES.map((n) => `<li>${n}</li>`).join("\n        ")}
      </ul>

      <div class="stage__copy">
        <p class="stage__eyebrow">Design &mdash; Build &mdash; Care</p>
        <h1 class="text-hero mt-2">${words.join(" ")} <span class="accent">${lastWord}</span></h1>
        <p class="lede mt-3">${COMPANY.intro}</p>
        <div class="stage__actions">
          <a href="/contact#start" class="btn btn--primary" data-magnetic>Start a Project<span class="btn__arrow">${ICON_ARROW}</span></a>
          <a href="#work" class="btn btn--secondary">View Our Work</a>
          <a href="${whatsappUrl()}" class="btn btn--secondary" target="_blank" rel="noopener"><span class="btn__whatsapp">${ICON_WHATSAPP}</span>WhatsApp</a>
        </div>
      </div>

      <div class="stage__panels">
        <div class="panel glass featured" data-featured>
          ${slides}
          <div class="featured__nav">
            <span class="featured__count" data-count aria-live="polite">1 / ${PORTFOLIO.length}</span>
            <button type="button" class="icon-btn" data-prev aria-label="Previous project">${ICON_LEFT}</button>
            <button type="button" class="icon-btn" data-next aria-label="Next project">${ICON_RIGHT}</button>
          </div>
        </div>

        <dl class="panel glass facts">
          ${FACTS.map((f) => `<div><span aria-hidden="true">${f.icon}</span><div class="facts__item"><dt>${f.label}</dt><dd>${f.value}</dd></div></div>`).join("\n          ")}
        </dl>

        <a href="/contact#start" class="panel offer">
          <span class="offer__top"><img src="${FOUNDER.photo}" alt="" /><span class="btn__arrow">${ICON_ARROW}</span></span>
          <p class="offer__title">${COMPANY.foundingSpotsRemaining} Founding Client spots left</p>
          <p class="offer__text">${COMPANY.foundingOffer}${COMPANY.foundingOfferEnds ? ` Ends ${COMPANY.foundingOfferEnds}.` : ""}</p>
        </a>
      </div>
    </section>`;
}

const pkg = (id) => PACKAGES.find((p) => p.id === id);

const SERVICE_TABS = [
  {
    id: "design",
    tab: "Design & Build",
    title: "Website Design & Build",
    desc: "Custom-built, mobile-first sites — from a simple one-page presence to a full multi-page marketing site.",
    facts: [
      ["Starter Site", pkg("starter").price],
      ["Starter delivery", pkg("starter").delivery],
      ["Business Site", pkg("business").price],
      ["Business delivery", pkg("business").delivery],
      ["Included", "Contact form and SEO"],
    ],
    link: ["Get started", "/contact?package=business#start"],
  },
  {
    id: "store",
    tab: "E-Commerce",
    title: "E-Commerce",
    desc: "An online store built to actually sell — product pages, cart and checkout, at an introductory rate for our first clients.",
    facts: [
      ["Introductory rate", pkg("ecommerce").price],
      ["Delivery", pkg("ecommerce").delivery],
      ["Included", "Catalogue, cart and checkout"],
      ["Plus", "Everything in Business"],
    ],
    link: ["Plan my store", "/contact?package=ecommerce#start"],
  },
  {
    id: "care",
    tab: "Care",
    title: "Maintenance & Care",
    desc: "Hosting, security updates, uptime monitoring, and monthly content edits, so your site keeps working for you after launch.",
    facts: MAINTENANCE_PLANS.map((p) => [p.name, `${p.price}${p.period}`]).concat([["Contract", "Month-to-month"]]),
    link: ["Compare care plans", "/services#maintenance"],
  },
  {
    id: "audit",
    tab: "Free Audit",
    title: "Free Audit",
    desc: "A real person reviews your current site and emails you an honest report within 48 hours — free, no obligation.",
    facts: [
      ["Cost", "Free"],
      ["Report", "Within 48 hours"],
      ["Obligation", "None"],
    ],
    link: ["Request my audit", "/audit"],
  },
];

function renderServiceTabs() {
  return `<div class="mt-4" data-service-tabs>
          <div class="service-tabs glass glass-tabs" data-tablist data-glass-tabs hidden>
            ${SERVICE_TABS.map((t, i) => `<button type="button" class="glass-tabs__tab${i === 0 ? " is-active" : ""}" id="tab-${t.id}" data-panel="panel-${t.id}">${t.tab}</button>`).join("\n            ")}
          </div>
          <div class="mt-3">
            ${SERVICE_TABS.map(
              (t) => `<div class="service-panel glass" id="panel-${t.id}">
              <div>
                <h3>${t.title}</h3>
                <p class="lede mt-2">${t.desc}</p>
                <a href="${t.link[1]}" class="btn btn--primary mt-4">${t.link[0]}<span class="btn__arrow">${ICON_ARROW}</span></a>
              </div>
              <ul class="service-panel__facts">
                ${t.facts.map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join("\n                ")}
              </ul>
            </div>`
            ).join("\n            ")}
          </div>
        </div>`;
}

function renderMarquee() {
  const items = [...SELLING_POINTS, ...COMPANY.areasServed.map((a) => `Serving ${a}`)];
  const track = items.map((i) => `<span class="marquee__item"><span class="dot"></span>${i}</span>`).join("");
  return `    <div class="marquee">
      <div class="marquee__track">${track}</div>
    </div>`;
}

function renderAbout() {
  return `    <section class="section" id="about">
      <div class="container">
        <div class="grid grid--2" style="align-items:center;gap:3rem;">
          <img src="${FOUNDER.photo}" alt="${FOUNDER.name}" class="reveal" style="border-radius:var(--radius-lg);width:100%;max-width:22rem;aspect-ratio:4/5;object-fit:cover;" loading="lazy" />
          <div>
            <h2 class="text-display reveal">${FOUNDER.name}</h2>
            <p class="lede mt-1 reveal">${FOUNDER.title}</p>
            <p class="mt-4 reveal" style="line-height:1.7;">${FOUNDER.bio}</p>
            <blockquote class="mt-4 reveal">${FOUNDER.reason}</blockquote>
          </div>
        </div>
      </div>
    </section>`;
}

function renderServices() {
  const packageCards = PACKAGES.map((p) => renderPackageCard(p)).join("\n          ");

  return `    <section class="section" id="services">
      <div class="container">
        <h2 class="text-display reveal"  data-word-reveal>What I build.</h2>

        ${renderServiceTabs()}

        <h3 class="mt-6 reveal" style="font-size:1.3rem;">Packages</h3>
        <div class="grid grid--3 mt-4">
          ${packageCards}
        </div>

        <div class="mt-5 reveal" style="display:flex;flex-wrap:wrap;gap:1.5rem;align-items:center;">
          <p class="footer-heading" style="margin-bottom:0;">Add-ons:</p>
          ${ADD_ONS.map((a) => `<span style="font-size:0.9rem;">${a.name} <span class="accent" style="font-weight:600;">${a.price}</span></span>`).join("")}
        </div>

        <p class="mt-5 reveal"><a href="/services" style="text-decoration:underline;">See full pricing, add-ons &amp; maintenance plans &rarr;</a></p>
      </div>
    </section>`;
}

function renderBanner() {
  return `    <section class="section section--dark contour-banner">
      <div class="contours" aria-hidden="true"><canvas data-contours></canvas></div>
      <div class="container"><p data-word-reveal>${COMPANY.tagline}</p></div>
    </section>`;
}

function renderWork() {
  const demoRow = DEMOS.map(
    (d) => `<a href="${d.externalHref || `/industries/${d.slug}`}" class="demo-tile reveal" style="--demo-rgb:${d.accentRgb};">
          <p class="demo-tile__cat">${d.category}</p>
          <p class="demo-tile__name">${d.name}</p>
        </a>`
  ).join("\n          ");

  return `    <section class="section" id="work">
      <div class="container">
        <h2 class="text-display reveal">What we've built.</h2>

        <div class="grid grid--3 mt-5">
          ${PORTFOLIO.map(
            (item) => `<a href="/work/${item.slug}" class="work-tile reveal">
            <div class="work-tile__visual"><img src="${asset(item.image)}" width="1280" height="750" alt="Screenshot of the ${item.name} website" loading="lazy" /></div>
            <div class="work-tile__body">
              <p class="work-tile__name">${item.name}</p>
              <p class="work-tile__tagline">${item.tagline}</p>
              <span class="work-tile__link">Visit live site ${ICON_ARROW}</span>
            </div>
          </a>`
          ).join("\n          ")}
        </div>

        ${PORTFOLIO.map(renderTestimonial).join("")}

        <h3 class="mt-6 reveal" style="font-size:1.1rem;color:var(--muted);">Industry concept demos</h3>
        <div class="grid grid--4 mt-3">
          ${demoRow}
        </div>
        <p class="mt-3 reveal" style="font-size:0.8rem;color:var(--muted);">These are concept demos for fictional businesses — not live sites, and their forms don't submit anywhere.</p>
        <p class="mt-2 reveal"><a href="/industries" style="text-decoration:underline;">See all industries &rarr;</a></p>
      </div>
    </section>`;
}

function renderApproach() {
  const steps = PROCESS_STEPS.map(
    (s) => `<div class="reveal">
          <p class="eyebrow">${s.step}</p>
          <h3 class="mt-2" style="font-size:1.2rem;">${s.name}</h3>
          <p class="mt-2 lede">${s.description}</p>
        </div>`
  ).join("\n          ");

  const maintenanceCards = MAINTENANCE_PLANS.map((p) => renderMaintenanceCard(p)).join("\n          ");

  return `    <section class="section" id="approach">
      <div class="container">
        <h2 class="text-display reveal">How a project runs.</h2>
        <div class="grid grid--3 mt-5">
          ${steps}
        </div>

        <div class="card card--highlight mt-6 reveal">
          <h3 style="font-size:1.2rem;">Why choose us</h3>
          <ul class="mt-3 grid grid--2" style="gap:0.75rem;font-size:0.9rem;">
            ${WHY_CHOOSE_US.map((w) => `<li style="display:flex;gap:0.5rem;"><span class="accent">&check;</span>${w}</li>`).join("\n            ")}
          </ul>
        </div>

        <h3 class="mt-6 reveal" style="font-size:1.2rem;">Maintenance &amp; Care</h3>
        <div class="grid grid--3 mt-4">
          ${maintenanceCards}
        </div>
        <p class="mt-3 reveal" style="font-size:0.85rem;color:var(--muted);">${MAINTENANCE_NOTE}</p>
      </div>
    </section>`;
}

function renderFaq() {
  return `    <section class="section" id="faq">
      <div class="container">
        <div class="home-faq">
          <div>
            <h2 class="text-display reveal">Before you ask.</h2>
            <p class="lede mt-3 reveal">The practical answers, straight from the terms you'd sign up to.</p>
            <p class="mt-4 reveal"><a href="/services#faq" style="text-decoration:underline;">See all questions &rarr;</a></p>
          </div>
          <div>
          ${HOME_FAQS.map(renderFaqItem).join("\n          ")}
          </div>
        </div>
      </div>
    </section>`;
}

function renderContact() {
  return `    <section class="section" id="contact">
      <div class="container" style="position:relative;z-index:1;">
        <div class="grid grid--2" style="align-items:start;gap:3rem;">
          <div>
            <h2 class="text-display reveal"  data-word-reveal>Let's build something.</h2>
            <p class="lede mt-3 reveal">Tell me about your project here or on WhatsApp, and I'll reply ${COMPANY.responseTime}.</p>

            <div class="mt-5 reveal" style="display:flex;flex-direction:column;gap:1rem;">
              ${renderWhatsAppRow()}
              <a href="mailto:${COMPANY.email}" style="display:flex;align-items:center;gap:0.75rem;"><span class="icon-btn">${iconMailSmall()}</span> ${COMPANY.email}</a>
              <p>${COMPANY.city} — serving ${COMPANY.areasServed.join(", ")}</p>
            </div>
            <p class="mt-4 reveal"><a href="/audit" style="text-decoration:underline;">Request a free audit instead &rarr;</a></p>
          </div>

          <form id="start" class="card glass reveal" action="/api/contact" method="post" data-ajax-form data-success-message="Thanks — that's sent. I'll reply ${COMPANY.responseTime}." >
            <div class="hp-field" aria-hidden="true">
              <label for="home-company-hp">Company</label>
              <input type="text" id="home-company-hp" name="company" tabindex="-1" autocomplete="off" />
            </div>
            <div class="field"><label for="home-name">Name *</label><input type="text" id="home-name" name="name" required /></div>
            <div class="field"><label for="home-business">Business name</label><input type="text" id="home-business" name="business" /></div>
            <div class="field"><label for="home-email">Email *</label><input type="email" id="home-email" name="email" required /></div>
            <div class="field"><label for="home-phone">Phone (optional)</label><input type="tel" id="home-phone" name="phone" /></div>
            <div class="field">
              <label for="home-package">Package</label>
              <select id="home-package" name="packageInterest">
                <option value="unsure">Not sure</option>
                <option value="starter">Starter Site — R4,000</option>
                <option value="business">Business Site — R8,500</option>
                <option value="ecommerce">E-Commerce Site — R18,000</option>
                <option value="custom">Custom</option>
                <option value="mockup">Free mockup</option>
              </select>
            </div>
            <div class="field"><label for="home-details">Project details *</label><textarea id="home-details" name="projectDetails" required></textarea></div>
            <div class="field field--checkbox">
              <input type="checkbox" id="home-consent" name="consent" required />
              <label for="home-consent">I agree to the <a href="/privacy">Privacy Policy</a>.</label>
            </div>
            <button type="submit" class="btn btn--primary" data-magnetic style="width:100%;">Send message</button>
            <p class="form-status" data-form-status hidden></p>
          </form>
        </div>
      </div>
    </section>`;
}

function iconMailSmall() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
}

export function buildHomePage() {
  const main = [
    renderHero(),
    renderMarquee(),
    renderAbout(),
    renderServices(),
    renderBanner(),
    renderWork(),
    renderApproach(),
    renderFaq(),
    renderContact(),
  ].join("\n\n");

  return {
    outFile: "index.html",
    html: renderPage({
      path: "/",
      title: "Aggrandize Web Co. — Websites for small businesses in Pietermaritzburg",
      description: COMPANY.intro,
      main,
      headerOnDark: true,
    }),
  };
}
