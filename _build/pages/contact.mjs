import { renderPage } from "../partials/layout.mjs";
import { COMPANY } from "../data.mjs";
import { ICON_WHATSAPP } from "../partials/icons.mjs";

export function buildContactPage() {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container">
        <div class="grid grid--2" style="align-items:start;gap:3rem;">
          <div>
            <p class="eyebrow reveal">Contact</p>
            <h1 class="text-display mt-2 reveal" data-word-reveal>Tell me about your project.</h1>
            <p class="lede mt-3 reveal">Fill in the form, and I'll reply ${COMPANY.responseTime}. Prefer to talk first? Call or WhatsApp.</p>

            <div class="mt-5 reveal" style="display:flex;flex-direction:column;gap:1rem;">
              <a href="tel:${COMPANY.phone.replace(/\s+/g, "")}" style="display:flex;align-items:center;gap:0.75rem;">
                <span class="icon-btn">${iconPhone()}</span> ${COMPANY.phoneDisplay}
              </a>
              <a href="https://wa.me/${COMPANY.whatsappNumber}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:0.75rem;">
                <span class="icon-btn">${ICON_WHATSAPP}</span> WhatsApp
              </a>
              <a href="mailto:${COMPANY.email}" style="display:flex;align-items:center;gap:0.75rem;">
                <span class="icon-btn">${iconMail()}</span> ${COMPANY.email}
              </a>
              <p style="display:flex;align-items:center;gap:0.75rem;"><span class="icon-btn">${iconPin()}</span> ${COMPANY.city} — serving ${COMPANY.areasServed.join(", ")}</p>
            </div>

            <p class="mt-5 reveal"><a href="/audit" style="text-decoration:underline;">Prefer a free audit first?</a></p>
          </div>

          <form id="start" class="card reveal" action="/api/contact" method="post" data-ajax-form data-success-message="Thanks — that's sent. I'll reply ${COMPANY.responseTime}.">
            <div class="hp-field" aria-hidden="true">
              <label for="contact-company-hp">Company</label>
              <input type="text" id="contact-company-hp" name="company" tabindex="-1" autocomplete="off" />
            </div>

            <div class="field">
              <label for="contact-name">Name *</label>
              <input type="text" id="contact-name" name="name" required />
            </div>

            <div class="field">
              <label for="contact-business">Business name</label>
              <input type="text" id="contact-business" name="business" />
            </div>

            <div class="field">
              <label for="contact-email">Email *</label>
              <input type="email" id="contact-email" name="email" required />
            </div>

            <div class="field">
              <label for="contact-phone">Phone / WhatsApp (optional)</label>
              <input type="tel" id="contact-phone" name="phone" />
            </div>

            <div class="field">
              <label for="contact-package">Package</label>
              <select id="contact-package" name="packageInterest">
                <option value="unsure">Not sure</option>
                <option value="starter">Starter Site — R4,000</option>
                <option value="business">Business Site — R8,500</option>
                <option value="ecommerce">E-Commerce Site — R18,000</option>
                <option value="custom">Custom</option>
                <option value="mockup">Free mockup</option>
              </select>
            </div>

            <div class="field">
              <label for="contact-details">Project details *</label>
              <textarea id="contact-details" name="projectDetails" required placeholder="Tell me a bit about your business and what you need"></textarea>
            </div>

            <div class="field field--checkbox">
              <input type="checkbox" id="contact-consent" name="consent" required />
              <label for="contact-consent">I agree to the <a href="/privacy" style="text-decoration:underline;">Privacy Policy</a> and consent to my details being used to reply to this enquiry.</label>
            </div>

            <button type="submit" class="btn btn--primary" data-magnetic style="width:100%;">Send message</button>
            <p class="form-status" data-form-status hidden></p>
          </form>
        </div>
      </div>
    </section>`;

  return {
    outFile: "contact.html",
    html: renderPage({
      path: "/contact",
      title: "Contact — Aggrandize Web Co.",
      description: `Get in touch with Aggrandize Web Co. for a quote or a free mockup. Based in ${COMPANY.city}, replying ${COMPANY.responseTime}.`,
      main,
    }),
  };
}

function iconPhone() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`;
}
function iconMail() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
}
function iconPin() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
}
