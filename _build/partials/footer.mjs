import { COMPANY } from "../data.mjs";
import { ICON_WHATSAPP } from "./icons.mjs";

export function renderFooter() {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="/" class="logo" aria-label="Aggrandize Web Co. — home">
            <span class="logo__name">Aggrandize<span class="accent">.</span></span>
            <span class="logo__tag">WEB CO.</span>
          </a>
          <p class="mt-3 lede max-w-sm">${COMPANY.intro}</p>
          <div class="mt-3" style="display:flex;gap:0.75rem;">
            <a href="${COMPANY.instagram}" class="icon-btn" target="_blank" rel="noopener" aria-label="Aggrandize Web Co. on Instagram">${iconInstagram()}</a>
            <a href="${COMPANY.facebook}" class="icon-btn" target="_blank" rel="noopener" aria-label="Aggrandize Web Co. on Facebook">${iconFacebook()}</a>
          </div>
        </div>

        <div>
          <p class="footer-heading">Contact</p>
          <ul class="footer-list">
            <li><a href="tel:${COMPANY.phone.replace(/\s+/g, "")}">${COMPANY.phoneDisplay}</a></li>
            <li><a href="https://wa.me/${COMPANY.whatsappNumber}" target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></li>
            <li>${COMPANY.city}</li>
          </ul>
        </div>

        <div>
          <p class="footer-heading">Areas Served</p>
          <ul class="footer-list">
            ${COMPANY.areasServed.map((a) => `<li>${a}</li>`).join("\n            ")}
          </ul>
        </div>

        <div>
          <p class="footer-heading">Explore</p>
          <ul class="footer-list">
            <li><a href="/services">Services &amp; Pricing</a></li>
            <li><a href="/industries">Industries</a></li>
            <li><a href="/compare">Compare</a></li>
            <li><a href="/audit">Free Audit</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
      </div>

      <div class="hairline mt-6"></div>

      <div class="footer-bottom">
        <p>${COMPANY.legalLine} &copy; ${year}. ${COMPANY.paymentNote}</p>
        <div class="footer-legal">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/refunds">Refunds</a>
          <a href="/cookies">Cookies</a>
          <a href="/legal">Company Information</a>
        </div>
      </div>
    </div>
  </footer>

  <a href="https://wa.me/${COMPANY.whatsappNumber}" class="whatsapp-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    ${ICON_WHATSAPP}
  </a>`;
}

function iconInstagram() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;
}
function iconFacebook() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 9h3V6h-3c-2 0-3.5 1.5-3.5 3.5V12H8v3h2.5v6h3v-6H16l.5-3h-3V9.5c0-.3.2-.5.5-.5Z"/></svg>`;
}
