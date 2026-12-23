export function renderPackageCard(pkg, { linkBase = "/contact" } = {}) {
  return `<article class="card ${pkg.featured ? "card--highlight" : ""} reveal">
          ${pkg.featured ? `<span class="badge">Most Popular</span>` : ""}
          <h3 class="mt-2" style="font-size:1.4rem;">${pkg.name}</h3>
          <p class="mt-1 price" style="font-size:2.4rem;">${pkg.price}${pkg.priceNote ? ` <span style="font-family:var(--font-body);font-size:0.9rem;font-weight:500;color:var(--muted);">${pkg.priceNote}</span>` : ""}</p>
          <p class="mt-1" style="font-size:0.85rem;color:var(--accent);font-weight:600;">${pkg.delivery} delivery</p>
          <p class="mt-3 lede">${pkg.description}</p>
          <ul class="mt-3" style="display:flex;flex-direction:column;gap:0.6rem;font-size:0.9rem;">
            ${pkg.features.map((f) => `<li style="display:flex;gap:0.5rem;"><span class="accent">&check;</span>${f}</li>`).join("\n            ")}
          </ul>
          <a href="${linkBase}?package=${pkg.id}#start" class="btn btn--secondary mt-4" style="width:100%;">Get started</a>
        </article>`;
}

export function renderMaintenanceCard(plan) {
  return `<article class="card ${plan.featured ? "card--highlight" : ""} reveal">
          <h3 style="font-size:1.2rem;">${plan.name}</h3>
          <p class="mt-1 price" style="font-size:2.1rem;">${plan.price}<span style="font-family:var(--font-body);font-size:0.9rem;font-weight:500;color:var(--muted);">${plan.period}</span></p>
          <ul class="mt-3" style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.875rem;">
            ${plan.features.map((f) => `<li style="display:flex;gap:0.5rem;"><span class="accent">&check;</span>${f}</li>`).join("\n            ")}
          </ul>
        </article>`;
}
