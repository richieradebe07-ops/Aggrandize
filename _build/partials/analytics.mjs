import { asset } from "./asset.mjs";

/* Vercel Web Analytics: page counts, no cookies. Needs Analytics switched on in
   the Vercel project; until then the second script 404s and nothing is counted.
   Pages with their own shell must include this too. */
export function renderAnalytics() {
  return `<script src="${asset("/assets/js/analytics.js")}" defer></script>
  <script src="/_vercel/insights/script.js" defer></script>`;
}
