import { payfastAccount, readNotification } from "./_lib/payfast.js";
import { sendPaidOrderEmails } from "./_lib/orderEmail.js";

// PayFast calls this after a payment. Anything but a 200 makes it try again
// later, so only our own failures (email or network) answer with an error.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }
  const account = payfastAccount();
  if (!account) {
    console.error("PayFast sent a payment but the PAYFAST_ settings are missing.");
    res.status(503).end();
    return;
  }

  try {
    const payment = await readNotification(req.body || {}, account);
    if (payment.problem) {
      console.error(`PayFast notification ignored: ${payment.problem}. Payment ${req.body?.pf_payment_id}, order ${req.body?.m_payment_id}.`);
      res.status(200).end();
      return;
    }
    const sent = await sendPaidOrderEmails(payment, account.test);
    res.status(sent ? 200 : 500).end();
  } catch (error) {
    console.error("Failed to handle a PayFast notification:", error);
    res.status(500).end();
  }
}
