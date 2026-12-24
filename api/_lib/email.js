import { Resend } from "resend";

const SITE_NAME = "Aggrandize Web Co.";
const FOUNDER_NAME = "Asanda Richard Radebe";
const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev";
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || "aggrandizewebco@gmail.com";

function esc(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function nl2br(value) {
  return esc(value).replace(/\n/g, "<br/>");
}

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

// Resend reports a refused email in its result instead of throwing. Turning
// that into an error stops a lost enquiry from being shown as "sent".
async function send(resend, message) {
  const { error } = await resend.emails.send(message);
  if (error) throw new Error(`Resend refused the email: ${error.name}: ${error.message}`);
}

// Contact form ("Request a quote" / "Free mockup"). Owner alert must send
// for this to report sent:true; the client confirmation is best-effort —
// its failure is logged, not surfaced, since the lead already reached the
// studio via the owner alert.
export async function sendContactNotification({
  name,
  business,
  packageInterest,
  email,
  phone,
  projectDetails,
  requestType = "quote",
  demo = "",
  page = null,
}) {
  const resend = getResend();
  if (!resend) {
    console.error("RESEND_API_KEY is not set — skipping contact notification emails.");
    return { sent: false, reason: "missing_api_key" };
  }

  const isMockup = requestType === "mockup";

  try {
    await send(resend, {
      from: FROM_EMAIL,
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: isMockup
        ? `New free mockup request from ${name}`
        : `New quote request from ${name}`,
      html: `
        <h2>${isMockup ? "New free mockup request" : "New quote request"}</h2>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Business:</strong> ${esc(business) || "—"}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Phone:</strong> ${esc(phone) || "—"}</p>
        <p><strong>Package interest:</strong> ${esc(packageInterest) || "—"}</p>
        ${demo ? `<p><strong>Came from demo:</strong> ${esc(demo)}</p>` : ""}
        <p><strong>Details:</strong><br/>${nl2br(projectDetails)}</p>
        ${page ? `<p><strong>Page:</strong> ${esc(page)}</p>` : ""}
      `,
    });
  } catch (error) {
    console.error("Failed to send contact owner alert email:", error);
    return { sent: false, reason: "send_failed" };
  }

  try {
    await send(resend, {
      from: FROM_EMAIL,
      to: email,
      replyTo: NOTIFY_EMAIL,
      subject: isMockup
        ? `We've received your free mockup request — ${SITE_NAME}`
        : `We've received your quote request — ${SITE_NAME}`,
      html: `
        <p>Hi ${esc(name)},</p>
        <p>Thanks for reaching out to ${SITE_NAME} — I've received your ${
          isMockup ? "free mockup request" : "quote request"
        } and will reply personally within 1 business day.</p>
        <p>— ${FOUNDER_NAME}</p>
      `,
    });
  } catch (error) {
    console.error("Failed to send contact client confirmation email:", error);
  }

  return { sent: true };
}

// Free website audit request.
export async function sendAuditNotification({ name, email, phone, business, websiteUrl, page = null }) {
  const resend = getResend();
  if (!resend) {
    console.error("RESEND_API_KEY is not set — skipping audit request emails.");
    return { sent: false, reason: "missing_api_key" };
  }

  try {
    await send(resend, {
      from: FROM_EMAIL,
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: `New free audit request from ${name}`,
      html: `
        <h2>New free website audit request</h2>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Business:</strong> ${esc(business) || "—"}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Phone:</strong> ${esc(phone) || "—"}</p>
        <p><strong>Website:</strong> ${esc(websiteUrl)}</p>
        ${page ? `<p><strong>Page:</strong> ${esc(page)}</p>` : ""}
      `,
    });
  } catch (error) {
    console.error("Failed to send audit owner alert email:", error);
    return { sent: false, reason: "send_failed" };
  }

  try {
    await send(resend, {
      from: FROM_EMAIL,
      to: email,
      replyTo: NOTIFY_EMAIL,
      subject: `We've received your audit request — ${SITE_NAME}`,
      html: `
        <p>Hi ${esc(name)},</p>
        <p>Thanks — I'll take a look at ${esc(websiteUrl)} and send back a short, honest audit by email within a couple of days.</p>
        <p>— ${FOUNDER_NAME}</p>
      `,
    });
  } catch (error) {
    console.error("Failed to send audit client confirmation email:", error);
  }

  return { sent: true };
}
