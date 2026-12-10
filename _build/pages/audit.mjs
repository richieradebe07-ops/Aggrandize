import { renderPage } from "../partials/layout.mjs";
import { COMPANY } from "../data.mjs";

export function buildAuditPage() {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container" style="max-width:40rem;">
        <p class="eyebrow reveal">Free Audit</p>
        <h1 class="text-display mt-2 reveal" data-word-reveal>A real look at your site. No charge, no catch.</h1>
        <p class="lede mt-3 reveal">A real person — not an automated score — reviews your site and emails you a short, honest report within 48 hours. Free, no obligation.</p>

        <form class="mt-5 reveal" action="/api/audit" method="post" data-ajax-form data-success-message="Thanks — I'll take a look and send your audit within 48 hours.">
          <div class="hp-field" aria-hidden="true">
            <label for="audit-company">Company</label>
            <input type="text" id="audit-company" name="company" tabindex="-1" autocomplete="off" />
          </div>

          <div class="field">
            <label for="audit-url">Website URL *</label>
            <input type="url" id="audit-url" name="websiteUrl" placeholder="https://yourbusiness.co.za" required />
          </div>

          <div class="field">
            <label for="audit-name">Name *</label>
            <input type="text" id="audit-name" name="name" required />
          </div>

          <div class="field">
            <label for="audit-email">Email *</label>
            <input type="email" id="audit-email" name="email" required />
          </div>

          <div class="field">
            <label for="audit-phone">Phone / WhatsApp (optional)</label>
            <input type="tel" id="audit-phone" name="phone" />
          </div>

          <div class="field">
            <label for="audit-business">Business name (optional)</label>
            <input type="text" id="audit-business" name="business" />
          </div>

          <div class="field field--checkbox">
            <input type="checkbox" id="audit-consent" name="consent" required />
            <label for="audit-consent">I agree to the <a href="/privacy" style="text-decoration:underline;">Privacy Policy</a> and consent to my details being used to send me this audit.</label>
          </div>

          <button type="submit" class="btn btn--primary" data-magnetic>Request my free audit</button>
          <p class="form-status" data-form-status hidden></p>
        </form>

        <p class="mt-4 reveal" style="font-size:0.85rem;color:var(--muted);">Prefer WhatsApp? Message us at <a href="https://wa.me/${COMPANY.whatsappNumber}" style="text-decoration:underline;">${COMPANY.phoneDisplay}</a>.</p>
      </div>
    </section>`;

  return {
    outFile: "audit.html",
    html: renderPage({
      path: "/audit",
      title: "Free Website Audit — Aggrandize Web Co.",
      description: "Get a free, honest review of your website from a real person — no automated score, no obligation. Report emailed within 48 hours.",
      main,
    }),
  };
}
