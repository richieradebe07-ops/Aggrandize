import { renderPage } from "../partials/layout.mjs";
import { COMPARISON_TABLE } from "../data.mjs";

export function buildComparePage() {
  const headerCells = COMPARISON_TABLE.columns.map((c) => `<th>${c}</th>`).join("");
  const rows = COMPARISON_TABLE.rows
    .map(
      (r) => `<tr>
              <td>${r.label}</td>
              ${r.values.map((v) => `<td>${v}</td>`).join("\n              ")}
            </tr>`
    )
    .join("\n          ");

  const main = `    <section class="section" style="padding-top:8rem;">
      <div class="container">
        <p class="eyebrow reveal">Compare</p>
        <h1 class="text-display mt-2 reveal" data-word-reveal>How we stack up.</h1>
        <p class="lede mt-3 max-w-md reveal">${COMPARISON_TABLE.note}</p>

        <div class="compare-table-wrap mt-5 reveal">
          <table class="compare-table">
            <thead><tr><th></th>${headerCells}</tr></thead>
            <tbody>
          ${rows}
            </tbody>
          </table>
        </div>

        <p class="mt-5 reveal"><a href="/contact#start" style="text-decoration:underline;">Start a project</a> or <a href="/services" style="text-decoration:underline;">see full pricing</a>.</p>
      </div>
    </section>`;

  return {
    outFile: "compare.html",
    html: renderPage({
      path: "/compare",
      title: "Compare — Aggrandize Web Co.",
      description: "How Aggrandize Web Co. compares to DIY website builders and traditional web agencies, on ownership, price, and turnaround.",
      main,
    }),
  };
}
