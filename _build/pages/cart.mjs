import { renderPage } from "../partials/layout.mjs";
import { asset } from "../partials/asset.mjs";
import { ICON_WHATSAPP } from "../partials/icons.mjs";
import { COMPANY, PACKAGES, ADD_ONS, MAINTENANCE_PLANS } from "../data.mjs";
import { CATALOGUE } from "../cart-catalogue.mjs";

const ADD_ON_NOTES = {
  logo: "A logo made for your business.",
  copywriting: "I write the wording for your site.",
  "extra-page": "For anything beyond the pages in your package.",
};

function choice({ type = "radio", name, value, title, price, note = "", tag = "" }) {
  return `<label class="choice">
                <input type="${type}" name="${name}" value="${value}" />
                <span class="choice__body">
                  <span class="choice__top"><span class="choice__title">${title}${tag ? ` <span class="badge">${tag}</span>` : ""}</span>${price ? `<span class="choice__price">${price}</span>` : ""}</span>
                  ${note ? `<span class="choice__note">${note}</span>` : ""}
                </span>
              </label>`;
}

function addOn(a) {
  if (!a.max) return choice({ type: "checkbox", name: `addon-${a.id}`, value: "1", title: a.name, price: a.price, note: ADD_ON_NOTES[a.id] });
  return `<div class="choice choice--qty">
                <span class="choice__body">
                  <span class="choice__top"><label class="choice__title" for="cart-${a.id}">${a.name}</label><span class="choice__price">${a.price} each</span></span>
                  <span class="choice__note">${ADD_ON_NOTES[a.id]}</span>
                </span>
                <span class="qty" data-qty>
                  <button type="button" class="qty__btn" data-step="-1" aria-label="Remove one ${a.name}">&minus;</button>
                  <input type="number" id="cart-${a.id}" name="addon-${a.id}" min="0" max="${a.max}" step="1" value="0" inputmode="numeric" />
                  <button type="button" class="qty__btn" data-step="1" aria-label="Add one ${a.name}">+</button>
                </span>
              </div>`;
}

export function buildCartPage() {
  const main = `    <section class="section cart-page">
      <div class="container">
        <div data-cart-done class="cart-done" tabindex="-1" hidden>
          <p class="eyebrow">Order received</p>
          <h1 class="text-display mt-2">Thank you. Your order is in.</h1>
          <p class="lede mt-3 max-w-md">Your reference is <strong data-cart-reference></strong>. As soon as PayFast confirms your deposit, a confirmation arrives by email. I'll then write to you ${COMPANY.responseTime} to ask for your wording, photos and logo.</p>
          <p class="mt-3 max-w-md">No email after an hour? Check your spam folder, then <a href="/contact#start" style="text-decoration:underline;">let me know</a> and quote your reference.</p>
          <p class="mt-4"><a href="/industries" class="btn btn--secondary">Look through the demos</a></p>
        </div>

        <form data-cart action="/api/checkout" method="post" aria-labelledby="cart-title" novalidate>
          <p class="eyebrow">Your cart</p>
          <h1 class="text-display mt-2" id="cart-title">Build your website order.</h1>
          <p class="lede mt-3 max-w-md">Pick what you need and see the price as you go. Pay a 50% deposit to start, and the rest when your site is finished.</p>
          <noscript><p class="mt-3">The cart needs JavaScript. You can also <a href="/contact#start" style="text-decoration:underline;">send me a message</a> with what you'd like.</p></noscript>

          <div class="cart-grid mt-5">
            <div class="cart-options" data-cart-options>
              <fieldset class="cart-step" id="cart-package">
                <legend>Package</legend>
                ${PACKAGES.map((p) => choice({ name: "package", value: p.id, title: p.name, price: p.price, tag: p.featured ? "Most Popular" : "", note: `${p.features.join(", ")}. Ready in ${p.delivery}.` })).join("\n                ")}
                <p class="cart-step__hint">Not sure which one fits? <a href="/contact#start">Ask me first</a>.</p>
              </fieldset>

              <fieldset class="cart-step">
                <legend>Add-ons <span>optional</span></legend>
                ${ADD_ONS.map(addOn).join("\n                ")}
              </fieldset>

              <fieldset class="cart-step">
                <legend>Care plan <span>optional, starts after launch</span></legend>
                ${choice({ name: "plan", value: "", title: "No care plan", note: "You arrange your own hosting and updates." })}
                ${MAINTENANCE_PLANS.map((p) => choice({ name: "plan", value: p.id, title: p.name, price: `${p.price}${p.period}`, note: `${p.features.join(", ")}.` })).join("\n                ")}
                <div class="cart-billing" data-cart-billing role="radiogroup" aria-label="How to pay for the care plan" hidden>
                  <label><input type="radio" name="billing" value="monthly" checked /> Pay monthly</label>
                  <label><input type="radio" name="billing" value="yearly" /> Pay yearly, 1 month free</label>
                </div>
              </fieldset>

              <fieldset class="cart-step" data-cart-offer hidden>
                <legend>Founding client offer <span>ends ${COMPANY.foundingOfferEnds}</span></legend>
                ${choice({ name: "offer", value: "discount", title: "15% off my package" })}
                ${choice({ name: "offer", value: "addon", title: "One free add-on", note: "Your most expensive add-on is free." })}
                <p class="cart-step__hint" data-cart-offer-hint hidden>Choose an add-on above and it comes off your total.</p>
                <p class="cart-step__hint">For the next ${COMPANY.foundingSpotsRemaining} clients. Your care plan price is also locked for life.</p>
              </fieldset>
            </div>

            <aside class="cart-summary card" data-cart-summary aria-labelledby="cart-summary-title" id="cart-summary">
              <h2 id="cart-summary-title">Your order</h2>
              <p class="cart-summary__empty" data-cart-empty>Nothing here yet. Choose a package to start.</p>
              <div data-cart-totals hidden>
                <ul class="cart-lines" data-cart-lines></ul>
                <p class="cart-total"><span>Once-off total</span><strong data-cart-total></strong></p>
                <p class="cart-sub"><span>50% deposit, paid now</span><span data-cart-deposit></span></p>
                <p class="cart-sub"><span>The rest, before your site goes live</span><span data-cart-balance></span></p>
                <p class="cart-sub" data-cart-plan hidden><span>After launch: <span data-cart-plan-name></span></span><span data-cart-plan-price></span></p>
                <p class="cart-summary__note" data-cart-need-package hidden>Choose a package to go with these.</p>
                <p class="cart-summary__note">Domain registration, stock photos and third-party fees aren't included.</p>
              </div>
              <button type="button" class="cart-clear" data-cart-clear hidden>Empty cart</button>
              <p class="visually-hidden" aria-live="polite" data-cart-live></p>
            </aside>

            <div class="cart-step cart-details" data-cart-details id="cart-details">
              <h2>Your details</h2>
              <div class="hp-field" aria-hidden="true">
                <label for="cart-company-hp">Company</label>
                <input type="text" id="cart-company-hp" name="company" tabindex="-1" autocomplete="off" />
              </div>
              <div class="cart-fields">
                <div class="field"><label for="cart-name">Name *</label><input type="text" id="cart-name" name="name" autocomplete="name" maxlength="100" required /></div>
                <div class="field"><label for="cart-business">Business name</label><input type="text" id="cart-business" name="business" autocomplete="organization" maxlength="100" /></div>
                <div class="field"><label for="cart-email">Email *</label><input type="email" id="cart-email" name="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="100" required /></div>
                <div class="field"><label for="cart-phone">Phone</label><input type="tel" id="cart-phone" name="phone" autocomplete="tel" maxlength="40" /></div>
              </div>
              <div class="field"><label for="cart-notes">Anything I should know?</label><textarea id="cart-notes" name="notes" maxlength="500" placeholder="What your business does, or a site you like"></textarea></div>
              <div class="field field--checkbox">
                <input type="checkbox" id="cart-consent" name="consent" required />
                <label for="cart-consent">I agree to the <a href="/terms" style="text-decoration:underline;">Terms</a>, the <a href="/refunds" style="text-decoration:underline;">Refund Policy</a> and the <a href="/privacy" style="text-decoration:underline;">Privacy Policy</a>, and to my details being used for this order. *</label>
              </div>
              <p class="form-status form-status--error" data-cart-status role="alert" hidden></p>
              <div class="cart-send">
                <button type="submit" class="btn btn--primary" data-cart-submit>Pay deposit</button>
                <a href="https://wa.me/${COMPANY.whatsapp}" class="btn btn--secondary" target="_blank" rel="noopener" data-cart-whatsapp><span class="btn__whatsapp">${ICON_WHATSAPP}</span>Order on WhatsApp</a>
              </div>
              <p class="cart-step__hint">You pay on PayFast's secure page and I never see your card details. Rather talk first or pay by EFT? WhatsApp opens with your order typed out, and you pay nothing yet.</p>
            </div>
          </div>
        </form>
      </div>
      <a href="#cart-summary" class="cart-bar glass" data-cart-bar hidden><span>Total <strong data-cart-total></strong></span><span>View order</span></a>
    </section>
    <script type="application/json" id="cart-catalogue">${JSON.stringify(CATALOGUE)}</script>
    <script src="${asset("/assets/js/order-core.js")}" defer></script>
    <script src="${asset("/assets/js/cart.js")}" defer></script>`;

  return {
    outFile: "cart.html",
    html: renderPage({
      path: "/cart",
      title: "Your Cart — Aggrandize Web Co.",
      description: "Choose a website package, add-ons and a care plan, see the total, and pay your 50% deposit securely through PayFast.",
      main,
    }),
  };
}
