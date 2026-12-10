import { renderPage } from "../partials/layout.mjs";
import { ICON_ARROW, ICON_WHATSAPP } from "../partials/icons.mjs";
import { renderPackageCard, renderMaintenanceCard } from "../partials/components.mjs";
import {
  COMPANY,
  FOUNDER,
  SELLING_POINTS,
  SERVICES,
  PACKAGES,
  ADD_ONS,
  MAINTENANCE_PLANS,
  MAINTENANCE_NOTE,
  PROCESS_STEPS,
  WHY_CHOOSE_US,
  WORK,
} from "../data.mjs";
import { DEMOS } from "../demos.mjs";

const HERO_ROWS = [
  { num: "01", title: "Website Design & Build", desc: "Custom-built, mobile-first sites — from a simple one-page presence to a full multi-page marketing site." },
  { num: "02", title: "E-Commerce", desc: "An online store built to actually sell — product pages, cart and checkout, at an introductory rate for our first clients." },
  { num: "03", title: "Maintenance & Care", desc: "Hosting, security updates, uptime monitoring, and monthly content edits, so your site keeps working for you after launch." },
  { num: "04", title: "Free Audit", desc: "A real person reviews your current site and emails you an honest report within 48 hours — free, no obligation." },
];

function renderHero() {
  const rows = HERO_ROWS.map(
    (r, i) => `<div class="numbered-row ${i === 0 ? "is-open" : ""}">
          <button type="button" class="numbered-row__head">
            <span class="numbered-row__label">
              <span class="numbered-row__num">${r.num}</span>
              <span class="numbered-row__title">${r.title}</span>
            </span>
            <span class="numbered-row__toggle">${ICON_ARROW}</span>
          </button>
          <div class="numbered-row__body"><div class="numbered-row__body-inner"><p>${r.desc}</p></div></div>
        </div>`
  ).join("\n        ");

  return `    <section class="section section--dark hero" style="padding-bottom:3rem;">
      <div class="glow-backdrop" aria-hidden="true"></div>
      <div class="floating-card reveal" style="top:15.5rem;left:2.5rem;">
        <p>Founding Client offer</p>
        <p>${COMPANY.foundingSpotsRemaining} spots remaining — ${COMPANY.foundingOffer}</p>
      </div>
      <div class="container hero__content">
        <p class="hero__location reveal">${iconPinSmall()} ${COMPANY.city}, South Africa</p>
        <h1 class="text-hero mt-3" data-word-reveal>${COMPANY.heroHeadline}</h1>
        <p class="lede mt-4 mx-auto max-w-md reveal">${COMPANY.intro}</p>

        <div class="hero__actions">
          <a href="/contact#start" class="btn btn--primary" data-magnetic>Start a Project<span class="btn__arrow">${ICON_ARROW}</span></a>
          <a href="#work" class="btn btn--secondary">View Our Work</a>
        </div>
      </div>

      <div class="hero__wordmark-wrap" aria-hidden="true">
        <p class="hero__wordmark text-wordmark mx-auto text-center">Aggrandize</p>
      </div>

      <div class="container mt-5" style="position:relative;z-index:2;">
        ${rows}
      </div>
    </section>`;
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
            <p class="eyebrow reveal">About</p>
            <h2 class="text-display mt-2 reveal" style="font-size:clamp(1.75rem,1.4rem + 1.5vw,2.5rem);">${FOUNDER.name}</h2>
            <p class="lede mt-1 reveal">${FOUNDER.title}</p>
            <p class="mt-4 reveal" style="line-height:1.7;">${FOUNDER.bio}</p>
            <blockquote class="mt-4 reveal">${FOUNDER.reason}</blockquote>
          </div>
        </div>
      </div>
    </section>`;
}

function renderServices() {
  const serviceCards = SERVICES.map(
    (s) => `<div class="card card--glow reveal">
          <h3 style="font-size:1.1rem;">${s.name}</h3>
          <p class="mt-2 lede">${s.pitch}</p>
        </div>`
  ).join("\n          ");

  const packageCards = PACKAGES.map((p) => renderPackageCard(p)).join("\n          ");

  return `    <section class="section" id="services">
      <div class="container">
        <p class="eyebrow reveal">Services</p>
        <h2 class="text-display mt-2 reveal" style="font-size:clamp(1.75rem,1.4rem + 1.5vw,2.5rem);" data-word-reveal>What I build.</h2>

        <div class="grid grid--3 mt-5">
          ${serviceCards}
        </div>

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
  return `    <section class="section section--dark" style="padding-block:4rem;text-align:center;">
      <div class="glow-backdrop" aria-hidden="true"></div>
      <div class="container" style="position:relative;z-index:1;">
        <p class="text-display reveal" style="font-size:clamp(1.75rem,1.2rem + 2.5vw,3rem);" data-word-reveal>${COMPANY.tagline}</p>
      </div>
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
        <p class="eyebrow reveal">Work</p>
        <h2 class="text-display mt-2 reveal" style="font-size:clamp(1.75rem,1.4rem + 1.5vw,2.5rem);">What we've built.</h2>

        <div class="grid grid--2 mt-5">
          <a href="/work/okuhle" class="work-tile reveal">
            <div class="work-tile__visual"><img src="${WORK.okuhle.image}" alt="Screenshot of the OKUHLE website" loading="lazy" class="parallax-img" /></div>
            <div class="work-tile__body">
              <p class="work-tile__name">${WORK.okuhle.name}</p>
              <p class="work-tile__tagline">${WORK.okuhle.tagline}</p>
              <span class="work-tile__link">Visit live site ${ICON_ARROW}</span>
            </div>
          </a>
          <a href="/work/hearth-and-crumb" class="work-tile reveal">
            <div class="work-tile__visual"><img src="${WORK.hearthAndCrumb.image}" alt="Screenshot of the Hearth &amp; Crumb demo" loading="lazy" class="parallax-img" /></div>
            <div class="work-tile__body">
              <p class="work-tile__name">${WORK.hearthAndCrumb.name} <span class="badge">Demo</span></p>
              <p class="work-tile__tagline">${WORK.hearthAndCrumb.tagline}</p>
              <span class="work-tile__link">View demo ${ICON_ARROW}</span>
            </div>
          </a>
        </div>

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
        <p class="eyebrow reveal">Approach</p>
        <h2 class="text-display mt-2 reveal" style="font-size:clamp(1.75rem,1.4rem + 1.5vw,2.5rem);">How a project runs.</h2>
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

function renderContact() {
  return `    <section class="section section--dark" id="contact">
      <div class="glow-backdrop" aria-hidden="true"></div>
      <div class="container" style="position:relative;z-index:1;">
        <div class="grid grid--2" style="align-items:start;gap:3rem;">
          <div>
            <p class="eyebrow reveal">Contact</p>
            <h2 class="text-display mt-2 reveal" style="font-size:clamp(1.75rem,1.4rem + 1.5vw,2.5rem);" data-word-reveal>Let's build something.</h2>
            <p class="lede mt-3 reveal">Tell me about your project, and I'll reply ${COMPANY.responseTime}.</p>

            <div class="mt-5 reveal" style="display:flex;flex-direction:column;gap:1rem;">
              <a href="tel:${COMPANY.phone.replace(/\s+/g, "")}" style="display:flex;align-items:center;gap:0.75rem;">${COMPANY.phoneDisplay}</a>
              <a href="https://wa.me/${COMPANY.whatsappNumber}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:0.75rem;"><span class="icon-btn">${ICON_WHATSAPP}</span> WhatsApp</a>
              <a href="mailto:${COMPANY.email}" style="display:flex;align-items:center;gap:0.75rem;">${COMPANY.email}</a>
              <p>${COMPANY.city} — serving ${COMPANY.areasServed.join(", ")}</p>
            </div>
            <p class="mt-4 reveal"><a href="/audit" style="text-decoration:underline;">Request a free audit instead &rarr;</a></p>
          </div>

          <form id="start" class="card reveal" action="/api/contact" method="post" data-ajax-form data-success-message="Thanks — that's sent. I'll reply ${COMPANY.responseTime}." style="background:var(--dark-surface);border-color:var(--dark-border);">
            <div class="hp-field" aria-hidden="true">
              <label for="home-company-hp">Company</label>
              <input type="text" id="home-company-hp" name="company" tabindex="-1" autocomplete="off" />
            </div>
            <div class="field"><label for="home-name">Name *</label><input type="text" id="home-name" name="name" required /></div>
            <div class="field"><label for="home-business">Business name</label><input type="text" id="home-business" name="business" /></div>
            <div class="field"><label for="home-email">Email *</label><input type="email" id="home-email" name="email" required /></div>
            <div class="field"><label for="home-phone">Phone / WhatsApp (optional)</label><input type="tel" id="home-phone" name="phone" /></div>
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

function iconPinSmall() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:12px;height:12px;display:inline;vertical-align:-1px;"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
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
