import { SITE_URL, COMPANY } from "../data.mjs";
import { asset } from "./asset.mjs";

export function renderHead({ title, description, path, ogImage = asset("/assets/img/og-image.jpg") }) {
  const canonical = `${SITE_URL}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: COMPANY.tradingName,
    image: `${SITE_URL}${ogImage}`,
    url: SITE_URL,
    email: COMPANY.email,
    areaServed: COMPANY.areasServed,
    address: {
      "@type": "PostalAddress",
      addressLocality: COMPANY.city,
      addressCountry: "ZA",
    },
    makesOffer: [
      { "@type": "Offer", name: "Website Design & Build", priceRange: "R4,000–R8,500" },
      { "@type": "Offer", name: "E-Commerce", priceRange: "R18,000+" },
      { "@type": "Offer", name: "Maintenance & Care", priceRange: "R250–R650/mo" },
    ],
    sameAs: [COMPANY.instagram, COMPANY.facebook],
  };

  return `<meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${canonical}" />
  <meta name="theme-color" content="#0B0B0C" />
  <link rel="icon" type="image/svg+xml" href="${asset("/assets/img/favicon.svg")}" />
  <link rel="apple-touch-icon" href="${asset("/assets/img/apple-touch-icon.png")}" />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${SITE_URL}${ogImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${SITE_URL}${ogImage}" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Marcellus&display=swap" rel="stylesheet" />

  <link rel="stylesheet" href="${asset("/assets/css/style.css")}" />
  <script>${renderThemeInitInline()}</script>
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
}

function renderThemeInitInline() {
  return `(function(){try{var KEY="aggrandize-theme";var stored=localStorage.getItem(KEY);var theme=(stored==="light"||stored==="dark")?stored:"dark";document.documentElement.setAttribute("data-theme",theme);}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;
}
