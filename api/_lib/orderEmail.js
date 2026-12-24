import { Resend } from "resend";
import "../../assets/js/order-core.js";
import { CATALOGUE } from "../../_build/cart-catalogue.mjs";

const { clean, price, describe, money } = globalThis.AggrandizeOrder;
const SITE_NAME = "Aggrandize Web Co.";
const FOUNDER_NAME = "Asanda Richard Radebe";
const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev";
export const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "aggrandizewebco@gmail.com";

const esc = (value) =>
  String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Resend reports a refused email in its result instead of throwing, so the
// result has to be checked or a lost order would look like a sent one.
// PayFast can repeat a notification; the key stops Resend sending it twice.
async function send(resend, message, idempotencyKey) {
  try {
    const { error } = await resend.emails.send(message, { idempotencyKey });
    if (error) console.error("Resend refused an order email:", error);
    return !error;
  } catch (error) {
    console.error("Failed to send an order email:", error);
    return false;
  }
}

// True only when the paid order reached the studio. The client's copy is best-effort.
export async function sendPaidOrderEmails({ order, reference, paymentId, paid, fee, net }, test) {
  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set, so a paid order was not emailed:", reference);
    return false;
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { name, email, business, phone, notes } = order;
  // Priced as it was when the client pressed Pay.
  const priced = price(clean(order.cart, CATALOGUE, order.at), CATALOGUE);
  const items = `<ul>${describe(priced).map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`;
  const mark = test ? "[TEST] " : "";
  const testNote = test ? "<p><strong>This was a test payment. No money moved.</strong></p>" : "";

  const reached = await send(resend, {
    from: FROM_EMAIL,
    to: NOTIFY_EMAIL,
    replyTo: email,
    subject: `${mark}Deposit paid: ${money(paid)} from ${name}, ${priced.package?.name || "website order"}`,
    html: `
      <h2>New paid order</h2>
      ${testNote}
      <p><strong>Deposit paid:</strong> ${money(paid)} (PayFast fee ${money(fee)}, you receive ${money(net)})</p>
      <p><strong>Reference:</strong> ${esc(reference)}. <strong>PayFast payment:</strong> ${esc(paymentId)}</p>
      ${items}
      ${priced.deposit === paid ? "" : "<p><strong>Site prices changed while this client was paying, so the prices above may not match what they agreed to.</strong></p>"}
      <p><strong>Name:</strong> ${esc(name)}</p>
      <p><strong>Business:</strong> ${esc(business) || "—"}</p>
      <p><strong>Email:</strong> ${esc(email)}</p>
      <p><strong>Phone:</strong> ${esc(phone) || "—"}</p>
      <p><strong>Notes:</strong><br/>${esc(notes).replace(/\n/g, "<br/>") || "—"}</p>
      <p>The client was told you'll reply within 1 business day to ask for their content.</p>
    `,
  }, `${reference}-studio`);
  if (!reached) return false;

  await send(resend, {
    from: FROM_EMAIL,
    to: email,
    replyTo: NOTIFY_EMAIL,
    subject: `${mark}Deposit received (${reference}) — ${SITE_NAME}`,
    html: `
      <p>Hi ${esc(name)},</p>
      ${testNote}
      <p>Thank you. Your deposit of <strong>${money(paid)}</strong> is paid and your order is confirmed. Your reference is <strong>${esc(reference)}</strong>.</p>
      ${items}
      <p>The other half is due when your site is finished, before it goes live.${priced.plan ? " Your care plan isn't charged until after launch." : ""}</p>
      <p>What happens next: I'll email you within 1 business day to ask for your wording, photos and logo. Your timeline starts once I have them.</p>
      <p>You can reply to this email with any questions. The <a href="https://www.aggrandizeweb.co.za/terms">terms</a> and <a href="https://www.aggrandizeweb.co.za/refunds">refund policy</a> apply to this order.</p>
      <p>— ${FOUNDER_NAME}</p>
    `,
  }, `${reference}-client`);
  return true;
}
