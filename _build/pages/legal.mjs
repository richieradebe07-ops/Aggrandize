import { renderLegalPage, renderLegalSections, renderPage } from "../partials/layout.mjs";
import {
  LEGAL_META,
  PRIVACY_SECTIONS,
  TERMS_SECTIONS,
  REFUNDS_SECTIONS,
  COOKIES_SECTIONS,
  COMPANY_INFO_ROWS,
} from "../legal-content.mjs";

export function buildLegalPages() {
  const pages = [
    {
      path: "/privacy",
      outFile: "privacy.html",
      title: "Privacy Policy",
      description: "How Aggrandize Web Co. collects, uses, and protects personal information, in line with POPIA.",
      sections: PRIVACY_SECTIONS,
    },
    {
      path: "/terms",
      outFile: "terms.html",
      title: "Terms & Conditions",
      description: "Terms of service for Aggrandize Web Co.",
      sections: TERMS_SECTIONS,
    },
    {
      path: "/refunds",
      outFile: "refunds.html",
      title: "Refund & Cancellation Policy",
      description: "Refund and cancellation terms for Aggrandize Web Co. projects and maintenance plans.",
      sections: REFUNDS_SECTIONS,
    },
    {
      path: "/cookies",
      outFile: "cookies.html",
      title: "Cookie Policy",
      description: "How Aggrandize Web Co. uses cookies, in line with POPIA.",
      sections: COOKIES_SECTIONS,
    },
  ];

  const results = pages.map((p) => ({
    outFile: p.outFile,
    html: renderLegalPage({
      path: p.path,
      title: p.title,
      description: p.description,
      meta: LEGAL_META,
      sectionsHtml: renderLegalSections(p.sections),
    }),
  }));

  const infoRowsHtml = COMPANY_INFO_ROWS.map(
    (r) => `<div class="info-row"><dt>${r.label}</dt><dd>${r.value}</dd></div>`
  ).join("\n          ");

  const companyMain = `    <section class="section" style="padding-top:8rem;">
      <div class="container max-w-lg">
        <p class="eyebrow reveal">Legal</p>
        <h1 class="text-display mt-2 reveal">Company Information</h1>
        <p class="legal-meta mt-2 reveal">Last updated ${LEGAL_META.policiesLastUpdated} · v${LEGAL_META.policyVersion}</p>

        <div class="legal-section reveal">
          <h2>About this page</h2>
          <p>Published in line with section 43 of the Electronic Communications and Transactions Act, which requires businesses trading online in South Africa to disclose these details.</p>
        </div>

        <div class="legal-section reveal">
          <h2>Details</h2>
          <dl>
          ${infoRowsHtml}
          </dl>
        </div>

        <div class="legal-section reveal">
          <h2>Payments</h2>
          <p>Pay your deposit online through PayFast, or by EFT. We never see or store your card details.</p>
        </div>

        <div class="legal-section reveal">
          <h2>Policies</h2>
          <ul>
            <li><a href="/terms">Terms &amp; Conditions</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/cookies">Cookie Policy</a></li>
            <li><a href="/refunds">Refund Policy</a></li>
          </ul>
        </div>
      </div>
    </section>`;

  results.push({
    outFile: "legal.html",
    html: renderPage({
      path: "/legal",
      title: "Company Information — Aggrandize Web Co.",
      description: "Company and contact details for Aggrandize Web Co., as required by the Electronic Communications and Transactions Act.",
      main: companyMain,
    }),
  });

  return results;
}
