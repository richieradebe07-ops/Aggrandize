import { ICON_SUN, ICON_MOON, ICON_MENU, ICON_CLOSE } from "./icons.mjs";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Services & Pricing", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Compare", href: "/compare" },
  { label: "Free Audit", href: "/audit" },
  { label: "Contact", href: "/contact" },
];

export function renderHeader({ onDark = false } = {}) {
  const navItems = NAV_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join("\n          ");
  const mobileNavItems = NAV_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join("\n        ");

  return `<header class="site-header${onDark ? " site-header--on-dark" : ""}" id="site-header">
    <div class="container site-header__bar">
      <a href="/" class="logo" aria-label="Aggrandize Web Co. — home">
        <span class="logo__name">Aggrandize<span class="accent">.</span></span>
        <span class="logo__tag">WEB CO.</span>
      </a>

      <nav class="main-nav" aria-label="Primary">
          ${navItems}
      </nav>

      <div class="header-actions">
        <button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-pressed="false" aria-label="Toggle dark mode">
          <span class="icon-sun">${ICON_SUN}</span>
          <span class="icon-moon">${ICON_MOON}</span>
        </button>
        <a href="/contact#start" class="btn btn--primary" data-magnetic>
          Start a Project
          <span class="btn__arrow">${iconArrowSmall()}</span>
        </a>
        <button type="button" class="icon-btn menu-toggle" aria-label="Open menu" aria-expanded="false">
          ${ICON_MENU}
        </button>
      </div>
    </div>
  </header>

  <nav class="mobile-nav" aria-label="Mobile">
    <button type="button" class="icon-btn menu-toggle" aria-label="Close menu" style="align-self:flex-end;">${ICON_CLOSE}</button>
        ${mobileNavItems}
        <a href="/contact#start" class="btn btn--primary">Start a Project</a>
  </nav>`;
}

function iconArrowSmall() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
}
