import { renderHead } from "./head.mjs";
import { asset } from "./asset.mjs";
import { renderHeader, renderDock } from "./header.mjs";
import { renderFooter } from "./footer.mjs";
import { renderWhatsAppFloat } from "./whatsapp.mjs";
import { renderAnalytics } from "./analytics.mjs";

export function renderPage({ title, description, path, main, ogImage, bodyClass = "", headerOnDark = false }) {
  return `<!DOCTYPE html>
<html lang="en-ZA">
<head>
  ${renderHead({ title, description, path, ogImage })}
</head>
<body class="${bodyClass}">
  <div class="bg-contours contours" aria-hidden="true"><canvas data-contours></canvas></div>
  <a href="#main" class="skip-link">Skip to content</a>
  ${renderHeader({ onDark: headerOnDark, path })}
  <main id="main">
${main}
  </main>
  ${renderFooter()}
  ${renderWhatsAppFloat()}
  ${renderDock({ path })}
  <script src="${asset("/assets/js/main.js")}" defer></script>
  <script src="${asset("/assets/js/contours.js")}" defer></script>
  ${renderAnalytics()}
</body>
</html>
`;
}

export function renderLegalPage({ path, title, description, meta, sectionsHtml }) {
  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container max-w-lg">
        <p class="eyebrow reveal">Legal</p>
        <h1 class="text-display mt-2 reveal">${title}</h1>
        <p class="legal-meta mt-2 reveal">Last updated ${meta.policiesLastUpdated} · v${meta.policyVersion}</p>
        <div class="mt-4">
          ${sectionsHtml}
        </div>
      </div>
    </section>`;
  return renderPage({ path, title: `${title} — Aggrandize Web Co.`, description, main });
}

export function renderLegalSections(sections) {
  return sections
    .map((s) => {
      const listHtml = s.list
        ? `<ul>${s.list.map((item) => `<li>${item}</li>`).join("")}</ul>`
        : "";
      const bodyHtml = s.body ? `<p>${s.body}</p>` : "";
      const afterHtml = s.after ? `<p>${s.after}</p>` : "";
      return `<div class="legal-section reveal">
            <h2>${s.heading}</h2>
            ${bodyHtml}
            ${listHtml}
            ${afterHtml}
          </div>`;
    })
    .join("\n");
}
