import { renderLogo } from "./logo.mjs";
import { ICON_SUN, ICON_MOON, ICON_MENU, ICON_CLOSE, ICON_HOME, ICON_GRID, ICON_BROWSER, ICON_SEARCH, ICON_CHAT, ICON_WHATSAPP, ICON_CART } from "./icons.mjs";
import { whatsappUrl } from "./whatsapp.mjs";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Compare", href: "/compare" },
  { label: "Free Audit", href: "/audit" },
  { label: "Contact", href: "/contact" },
];

const DOCK_LINKS = [
  { label: "Home", href: "/", icon: ICON_HOME },
  { label: "Work", href: "/#work", icon: ICON_BROWSER },
  { label: "Services", href: "/services", icon: ICON_GRID },
  { label: "Audit", href: "/audit", icon: ICON_SEARCH },
  { label: "Contact", href: "/contact", icon: ICON_CHAT },
];

function isCurrent(href, path) {
  if (href === "/#work") return path.startsWith("/work/");
  return href === path || (href !== "/" && path.startsWith(`${href}/`));
}

function tab(link, path) {
  const current = isCurrent(link.href, path);
  return `<a href="${link.href}" class="glass-tabs__tab${current ? " is-active" : ""}"${current ? ' aria-current="page"' : ""}>${link.icon || ""}${link.label}</a>`;
}

/* Phone tab bar — the same glass tabs as the desktop nav, fixed at the bottom. */
export function renderDock({ path = "/" } = {}) {
  return `<nav class="dock glass glass-tabs" aria-label="Quick links" data-glass-tabs>
    ${DOCK_LINKS.map((l) => tab(l, path)).join("\n    ")}
  </nav>`;
}

export function renderHeader({ onDark = false, path = "/" } = {}) {
  const navItems = NAV_LINKS.map((l) => tab(l, path)).join("\n          ");
  const mobileNavItems = NAV_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join("\n        ");

  return `<header class="site-header${onDark ? " site-header--on-dark" : ""}" id="site-header">
    <div class="container site-header__bar">
      ${renderLogo()}

      <nav class="main-nav glass glass-tabs" aria-label="Primary" data-glass-tabs>
          ${navItems}
      </nav>

      <div class="header-actions">
        <button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-pressed="false" aria-label="Toggle dark mode">
          <span class="icon-sun">${ICON_SUN}</span>
          <span class="icon-moon">${ICON_MOON}</span>
        </button>
        <a href="/cart" class="icon-btn cart-link" aria-label="Your cart" data-cart-link${path === "/cart" ? ' aria-current="page"' : ""}>
          ${ICON_CART}
          <span class="cart-link__count" data-cart-count aria-hidden="true" hidden></span>
        </a>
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
        <a href="${whatsappUrl()}" class="btn btn--secondary" target="_blank" rel="noopener"><span class="btn__whatsapp">${ICON_WHATSAPP}</span>WhatsApp me</a>
  </nav>`;
}

function iconArrowSmall() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
}
