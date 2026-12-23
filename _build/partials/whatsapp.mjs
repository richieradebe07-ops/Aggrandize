import { COMPANY } from "../data.mjs";
import { ICON_WHATSAPP } from "./icons.mjs";

/* Opens a WhatsApp chat with a first message already typed. Pass a different
   message for pages with a more specific ask. */
export function whatsappUrl(message = COMPANY.whatsappMessage) {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* Contact-list row, matching the email row. */
export function renderWhatsAppRow() {
  return `<a href="${whatsappUrl()}" class="contact-row" target="_blank" rel="noopener"><span class="icon-btn icon-btn--whatsapp">${ICON_WHATSAPP}</span> WhatsApp ${COMPANY.whatsappDisplay}</a>`;
}

/* Floating button. main.js hides it over the home hero, the contact form and
   the footer, which already offer WhatsApp themselves. */
export function renderWhatsAppFloat() {
  return `<a href="${whatsappUrl()}" class="wa-float glass" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" data-whatsapp-float>${ICON_WHATSAPP}<span>WhatsApp me</span></a>`;
}
