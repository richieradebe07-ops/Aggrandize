// Real legal copy, ported from the previous version of this site (POPIA
// Privacy Policy, Terms, Refund Policy, Cookie Policy, Company Information —
// ECTA s43) and adapted only where the underlying facts changed for this
// rebuild: no "Get Started" multi-step brief/checkout flow, no Vercel Blob
// image uploads, and deposits are paid in the cart through PayFast or by EFT.
// Legal substance (POPIA rights, retention periods, cancellation terms) is
// otherwise unchanged from the real, previously-published version.

import { COMPANY as COMPANY_DATA } from "./data.mjs";

const LEGAL_NAME = "Asanda Richard Radebe, trading as Aggrandize Web Co.";
const PHYSICAL_ADDRESS = "Pietermaritzburg, KwaZulu-Natal, South Africa";
const INFO_OFFICER = "Asanda Richard Radebe";
const POLICY_VERSION = "2.4";
const POLICIES_LAST_UPDATED = "24 December 2026";

export const LEGAL_META = {
  legalName: LEGAL_NAME,
  physicalAddress: PHYSICAL_ADDRESS,
  informationOfficer: INFO_OFFICER,
  policyVersion: POLICY_VERSION,
  policiesLastUpdated: POLICIES_LAST_UPDATED,
};

export const PRIVACY_SECTIONS = [
  {
    heading: "1. Who we are",
    body: `${LEGAL_NAME} ("Aggrandize", "we", "us") designs and builds websites for small businesses. We are the Responsible Party for the personal information described in this policy under the Protection of Personal Information Act 4 of 2013 (POPIA). Our Information Officer is ${INFO_OFFICER}, reachable at <a href="mailto:${COMPANY_DATA.email}">${COMPANY_DATA.email}</a>. Physical address: ${PHYSICAL_ADDRESS}.`,
  },
  {
    heading: "2. Information we collect",
    list: [
      "Contact and quote-request forms: your name, business name, email address, the package you're interested in, your phone number (optional), your message, and which of our demo sites you came from, if any.",
      "Cart orders: the package, add-ons and care plan you chose, plus your name, business name, email address, phone number (optional) and any notes. PayFast collects your card or bank details on its own page, and we never see them. If you send the order by WhatsApp, it arrives as a normal WhatsApp message from your number.",
      "Visit statistics: which pages are opened, the site you came from, and your approximate location, browser and device type. This uses Vercel Web Analytics, which sets no cookies and gives us totals, not a record of who you are.",
      "Free audit requests: your name, email address, phone (optional), business name (optional), and the website URL you'd like reviewed.",
      "Consent records: when you tick the privacy consent box on a form, we record that you agreed.",
      "Email and WhatsApp: messages you send us directly, and the phone number you message from.",
    ],
    after: "We do not knowingly collect information from anyone under 18.",
  },
  {
    heading: "3. Why we use it",
    list: [
      "To respond to your enquiry and prepare quotes",
      "To review your site and send you a free audit report, if you've requested one",
      "To plan, build, and deliver the website you've paid for",
      "To process payments and keep financial records",
      "To provide maintenance and support if you subscribe to a maintenance plan",
      "To see which pages and demo sites are useful, and improve them",
    ],
    after: "We will not send you marketing messages unless you've agreed to receive them, and you can opt out at any time.",
  },
  {
    heading: "4. Our lawful basis",
    body: "We process your information because you've consented to it, because it's needed to take steps towards or perform a contract with you, because the law requires it (for example, keeping financial records), or because we have a legitimate interest that doesn't override your rights.",
  },
  {
    heading: "5. Who we share it with",
    body: `We don't sell your personal information. We share it only with service providers ("operators") who help us run the business, and only as far as they need it:`,
    list: [
      "Vercel: website hosting and visit statistics",
      "Resend: sending email notifications",
      "PayFast: taking online payments. It receives your name, email address, order and any notes with the payment",
      "Google (Gmail): business email",
      "Meta (WhatsApp): messages, if you choose to contact us on WhatsApp",
    ],
    after: "We may also disclose information where the law requires it.",
  },
  {
    heading: "6. Information stored outside South Africa",
    body: "Some of these providers store data on servers outside South Africa. We use only reputable providers that are bound by data-protection laws or contractual obligations offering protection comparable to POPIA, as section 72 of POPIA requires.",
  },
  {
    heading: "7. How long we keep it",
    list: [
      "Enquiries that don't become projects: up to 12 months, then deleted",
      "Client project records, invoices, and payment records: 5 years after the project ends, to meet tax and legal record-keeping requirements",
    ],
  },
  {
    heading: "8. How we protect it",
    body: "Our site uses encrypted connections (SSL/TLS). Access to client information is limited to Aggrandize, and we use secure, access-controlled services to store it. No system is completely secure, but we take reasonable technical and organisational steps to prevent loss, misuse, or unauthorised access. If a security compromise affects your information, we will notify you and the Information Regulator as POPIA requires.",
  },
  {
    heading: "9. Your rights",
    body: "You have the right to:",
    list: [
      "ask whether we hold your information and request a copy of it",
      "ask us to correct or delete inaccurate, outdated, or unnecessary information",
      "object to us processing it, or withdraw your consent at any time",
      "refuse direct marketing",
      "lodge a complaint with the Information Regulator",
    ],
    after: `To make a request, email <a href="mailto:${COMPANY_DATA.email}">${COMPANY_DATA.email}</a>. We may need to verify your identity, and we'll respond within 30 days.`,
  },
  {
    heading: "10. Complaints",
    body: `If you're unhappy with how we've handled your information, please contact us first. You can also complain to the Information Regulator (South Africa) at <a href="https://www.inforegulator.org.za" target="_blank" rel="noopener">www.inforegulator.org.za</a>.`,
  },
  {
    heading: "11. Changes to this policy",
    body: "We may update this policy. The date and version at the top show when it last changed. Significant changes will be highlighted on this page.",
  },
];

export const TERMS_SECTIONS = [
  {
    heading: "1. About these terms",
    body: `These terms apply to your use of this website and to any website design, development, or maintenance services you buy from ${LEGAL_NAME}. By using the site, or by ticking the agreement box on a form, you accept them. For larger projects, we may also ask you to sign a Service Agreement. If that agreement conflicts with these terms, the signed agreement wins.`,
  },
  {
    heading: "2. Our services and prices",
    body: `Packages, add-ons, maintenance plans, and prices are listed on our <a href="/services">Services &amp; Pricing</a> page, in South African Rand. Prices shown are for guidance until your project brief is confirmed. If your brief needs work beyond the chosen package, we'll quote it and get your approval before doing it. Prices may change for future projects. Confirmed projects keep their agreed price.`,
  },
  {
    heading: "3. What's not included",
    body: "Unless stated in your package or quote, prices don't include:",
    list: [
      "Domain registration",
      "Third-party subscriptions or platform fees (e.g. Shopify, paid plugins, premium fonts)",
      "Stock photography",
      "Ongoing hosting after launch (available through a maintenance plan)",
    ],
    after: `Domain registration fees are paid separately to the domain registrar, not to us. Ongoing hosting and domain management after launch are included in every maintenance plan — see <a href="/services#maintenance">Maintenance &amp; Care</a>.`,
  },
  {
    heading: "4. Payment",
    body: `Standard terms are a 50% deposit, 50% on completion. You can pay the deposit online in the cart, where PayFast handles the payment on its own secure page, or by EFT. Paying the deposit online places your order for the items and price shown in the cart. For EFT, banking details are sent to you by email — never published on the site, and never requested by any other channel. Work begins only once your deposit has been received. The final balance must be paid before the site is launched on your domain and before ownership is transferred. Late payments may pause work. Every payment is covered by the same <a href="/refunds">Refund Policy</a>.`,
  },
  {
    heading: "5. Your responsibilities",
    body: "You agree to provide the content, images, and feedback we need, within a reasonable time. You confirm that you own, or have permission to use, all content and images you provide, and that they don't infringe anyone else's rights or break any law. You're responsible for the accuracy of your business information shown on your site.",
  },
  {
    heading: "6. Timelines and revisions",
    body: "Estimated timelines (Starter 1–2 weeks, Business 3–4 weeks, E-Commerce 4–6 weeks) start when we receive your deposit and the content we need. Delays in content or feedback extend the timeline. Each project includes 2 rounds of revisions, each submitted as one consolidated list. Further revisions are quoted separately. If we don't hear from you for 30 days, the project is paused, and restarting may need a new timeline.",
  },
  {
    heading: "7. Ownership",
    body: `Once you've paid in full, you own the final website design, content, and code we created for you, and we'll transfer the relevant accounts or files to you. We keep ownership of our general tools, templates, and know-how used across projects. Third-party assets remain under their own licences. Unless you tell us otherwise in writing, we may show the finished project in our portfolio and include a small "Website by Aggrandize Web Co." credit link in your site's footer.`,
  },
  {
    heading: "8. Warranty and support",
    body: "We'll fix bugs caused by our original build free of charge for 14 days after launch. After that, support and changes are covered by a maintenance plan or quoted separately.",
  },
  {
    heading: "9. Maintenance plans",
    body: `Maintenance plans are billed monthly (or annually if prepaid) and continue until cancelled. Either party can cancel with 30 days' written notice.<br/><br/>A "small content edit" is a quick change — updating text, swapping an image, changing prices, or adding a short news item — that takes roughly 30 minutes or less. New pages, redesigns, and new features are quoted separately. Unused edits don't roll over.<br/><br/>Response targets by tier: Standard — 3-day reply; Premium — 48-hour priority reply.<br/><br/>The Founding Client locked-in rate applies for as long as the plan stays active without a break.`,
  },
  {
    heading: "10. Cancellations and refunds",
    body: `See our <a href="/refunds">Refund Policy</a>.`,
  },
  {
    heading: "11. Limitation of liability",
    body: "We build every site with care, but we can't guarantee it will produce any particular number of visitors, enquiries, or sales. To the extent the law allows, we're not liable for indirect or consequential losses (such as lost profits), and our total liability for any project is limited to the amount you've paid us for it. Nothing in these terms limits rights you have under South African law that can't be excluded.",
  },
  {
    heading: "12. Acceptable use of this website",
    body: "Don't misuse the site, attempt to disrupt it, or submit unlawful, harmful, or infringing content through its forms.",
  },
  {
    heading: "13. Governing law",
    body: "These terms are governed by the laws of the Republic of South Africa.",
  },
  {
    heading: "14. Contact",
    body: `${LEGAL_NAME}, ${PHYSICAL_ADDRESS}. <a href="mailto:${COMPANY_DATA.email}">${COMPANY_DATA.email}</a>`,
  },
];

export const REFUNDS_SECTIONS = [
  {
    heading: "1. Cooling-off period",
    body: "If you're entitled to a cooling-off period under section 44 of the Electronic Communications and Transactions Act, you can cancel within 7 days of paying your deposit and receive a full refund, as long as we haven't started work. We start work only after our kickoff with you. If you ask us to start within those 7 days, you agree that the cooling-off refund no longer applies once work has begun.",
  },
  {
    heading: "2. Cancelling after work has started",
    body: "Either party may cancel a project in writing. If a project is cancelled after work has started, you pay for the work completed to date, calculated as a fair share of the total project fee. Any amount you've paid above that is refunded. Any shortfall is invoiced.",
  },
  {
    heading: "3. Paused projects",
    body: "If we don't hear from you for 30 days, the project is paused. Paused projects can restart with a new timeline. Payments made remain credited to the project for up to 6 months.",
  },
  {
    heading: "4. Maintenance plans",
    body: `Cancel any time with 30 days' written notice. Payments already made for the current month aren't refunded. Annual prepayments are refunded pro rata for full unused months. Unused monthly content edits aren't refunded or credited if you cancel mid-month — see our <a href="/terms">Terms &amp; Conditions</a> for what counts as an edit.`,
  },
  {
    heading: "5. How refunds are paid",
    body: "Approved refunds are paid within 30 days, by EFT to an account in the payer's name.",
  },
  {
    heading: "6. Contact",
    body: `Email <a href="mailto:${COMPANY_DATA.email}">${COMPANY_DATA.email}</a> to cancel or ask about a refund.`,
  },
];

export const COOKIES_SECTIONS = [
  {
    heading: "1. What cookies are",
    body: "Cookies and similar technologies (such as your browser's local storage) are small pieces of data stored on your device, used to make a site work.",
  },
  {
    heading: "2. Strictly necessary (always on)",
    list: [
      "Theme preference (local storage): remembers whether you chose light or dark mode",
      "Cart (local storage): remembers the package, add-ons and care plan you picked, until you pay the deposit or empty the cart. Your name and contact details are never stored on your device",
    ],
    after: "This is needed for the site to work as intended and doesn't require consent. We count visits with Vercel Web Analytics, which works without cookies and stores nothing on your device. We don't set any analytics, advertising, or tracking cookies.",
  },
  {
    heading: "3. Third-party links",
    body: "Clicking through to Facebook or Instagram takes you to their sites, where their own cookie policies apply.",
  },
  {
    heading: "4. Changes to this policy",
    body: "If we add any non-essential cookies in future, this page will be updated first, and we'll ask for your consent before they're set.",
  },
];

export const COMPANY_INFO_ROWS = [
  { label: "Full name", value: LEGAL_NAME },
  { label: "Legal status", value: "Sole proprietor. No company registration or VAT number." },
  { label: "Physical address", value: PHYSICAL_ADDRESS },
  { label: "Email", value: `<a href="mailto:${COMPANY_DATA.email}">${COMPANY_DATA.email}</a>` },
  { label: "Website", value: `<a href="https://www.aggrandizeweb.co.za">aggrandizeweb.co.za</a>` },
  { label: "Information Officer", value: INFO_OFFICER },
];
