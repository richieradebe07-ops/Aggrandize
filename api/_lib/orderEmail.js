import { Resend } from "resend";
import "../../assets/js/order-core.js";

const { describe, money } = globalThis.AggrandizeOrder;
const SITE_NAME = "Aggrandize Web Co.";
const FOUNDER_NAME = "Asanda Richard Radebe";
const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "aggrandizewebco@gmail.com";

const esc = (value) =>
  String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Resend reports a refused email in its result instead of throwing, so the
// result has to be checked or a lost order would look like a sent one.
async function send(resend, message) {
  try {
    const { error } = await resend.emails.send(message);
    if (error) console.error("Resend refused an order email:", error);
    return !error;
  } catch (error) {
    console.error("Failed to send an order email:", error);
    return false;
  }
}

// True only when the order reached the studio. The client's copy is best-effort.
export async function sendOrderEmails({ priced, name, email, business, phone, notes }) {
  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set, so the order email was not sent.");
    return false;
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const order = `<ul>${describe(priced).map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`;

  const reached = await send(resend, {
    from: FROM_EMAIL,
    to: NOTIFY_EMAIL,
    replyTo: email,
    subject: `New order from ${name}: ${priced.package.name}, ${money(priced.total)}`,
    html: `
      <h2>New website order</h2>
      ${order}
      <p><strong>Name:</strong> ${esc(name)}</p>
      <p><strong>Business:</strong> ${esc(business) || "—"}</p>
      <p><strong>Email:</strong> ${esc(email)}</p>
      <p><strong>Phone:</strong> ${esc(phone) || "—"}</p>
      <p><strong>Notes:</strong><br/>${esc(notes).replace(/\n/g, "<br/>") || "—"}</p>
      <p>Nothing has been paid. Reply to this email to confirm the order with the client.</p>
    `,
  });
  if (!reached) return false;

  await send(resend, {
    from: FROM_EMAIL,
    to: email,
    replyTo: NOTIFY_EMAIL,
    subject: `Your website order — ${SITE_NAME}`,
    html: `
      <p>Hi ${esc(name)},</p>
      <p>Thanks for your order. Here's what you chose:</p>
      ${order}
      <p>I'll reply within 1 business day to confirm the details and your price. You don't need to pay anything yet.</p>
      <p>— ${FOUNDER_NAME}</p>
    `,
  });
  return true;
}
