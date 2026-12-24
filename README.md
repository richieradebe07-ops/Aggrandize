# Aggrandize Web Co.

Aggrandize Web Co. — a one-person web design studio in Pietermaritzburg, South Africa, building fast, mobile-first websites for small businesses. This repo is the studio's own marketing site: a portfolio and sales tool meant to convert visitors into clients.

## Tech stack

- Plain HTML, CSS, and vanilla JS. No frameworks, no client-side build step.
- Deployed to [Vercel](https://vercel.com) as a static site, with three serverless functions under `/api` for form handling.
- Two font families (Marcellus for headings, Figtree for text) loaded from Google Fonts with `display=swap`.
- Dark by default, with a light mode, via a `data-theme` attribute on `<html>`, set by an inline no-flash script in `<head>`, togglable in the header, remembered in `localStorage`.

## Project structure

```
.
├── index.html, services.html, compare.html, audit.html, contact.html
├── privacy.html, terms.html, refunds.html, cookies.html, legal.html
├── industries/
│   ├── index.html              # Industries hub
│   ├── <slug>/index.html       # 12 working concept demos, one per industry
│   └── photo-credits.html      # Credits for the demo photos (required by their licence)
├── work/
│   ├── okuhle/index.html       # Live client case study
│   └── hearth-and-crumb/index.html  # Demo concept (not a client)
├── assets/
│   ├── css/style.css           # The entire stylesheet — tokens, components, motion
│   ├── js/main.js              # Theme toggle, nav, reveal animations, forms, etc.
│   ├── js/order-core.js        # Cart rules and prices, shared by the cart page and the API
│   ├── js/cart.js              # Cart page behaviour
│   ├── js/contours.js         # Moving contour-line background (still SVG fallback)
│   ├── js/theme-init.js        # Reference copy of the inline no-flash script (the real one is inlined in <head>)
│   └── img/
├── api/
│   ├── contact.js              # Quote/mockup request form handler
│   ├── checkout.js             # Prices the cart, returns a signed PayFast form
│   ├── payfast-notify.js       # Checks PayFast's payment notice, then sends the emails
│   ├── audit.js                # Free audit request form handler
│   └── _lib/                   # Shared helpers (Resend email, rate limiting, honeypot check)
├── _build/                     # Local, dev-only static site generator (see below) — not deployed
├── vercel.json                 # cleanUrls + asset caching
└── package.json                # Just the `resend` dependency, for the two API functions
```

## How the HTML is generated

The deployed site is plain, pre-built HTML — nothing runs at request time except the `/api` functions. But hand-copying the header, footer, and theme script across ~20 pages invites drift, so there's a small local Node script, `_build/build.mjs`, that assembles each page from shared partials and writes the real `.html` files into the repo.

**This script is a development convenience, not a build step the deployment depends on.** Vercel never runs it — it serves the `.html` files already committed in the repo, exactly as a static site would. Run it yourself after editing anything under `_build/`:

```bash
node _build/build.mjs
```

Content and business facts (pricing, copy, company details, industry demo data, legal text) live in `_build/data.mjs`, `_build/demos.mjs`, and `_build/legal-content.mjs` — edit there, then re-run the generator, rather than hand-editing the generated `.html` files directly (edits to those will be overwritten on the next run).

## Forms

Both real forms (the contact/quote form and the free audit form) post as JSON to the two `/api` functions, which validate the input, check a honeypot field and a basic rate limit, then send two emails via [Resend](https://resend.com): an alert to the studio inbox and a confirmation to the visitor. See `.env.example` for the required environment variables.

## Cart

`/cart` lets a client pick one package, add-ons and a care plan, then pay the 50% deposit through PayFast or send the order on WhatsApp. Care plans are never charged here. Prices, the founding offer and its end date all come from `_build/data.mjs`. The rules live in `assets/js/order-core.js`, which the page and the API both use, so the amount is always worked out again on the server.

1. `/api/checkout` prices the cart and returns a signed PayFast form. The order is packed into the payment itself, because there is no database.
2. The client pays on PayFast's page.
3. PayFast calls `/api/payfast-notify`, which checks the signature, the amount and PayFast's own confirmation before it emails the studio and the client.

The live site needs `PAYFAST_MERCHANT_ID`, `PAYFAST_MERCHANT_KEY` and `PAYFAST_PASSPHRASE` set for Production in Vercel. The passphrase must match the one in the PayFast dashboard. Without all three, the live cart says online payment isn't available. Previews and local runs always use PayFast's published test account, so no real money moves.

Run `node --test _build/tests/order.test.mjs _build/tests/payfast.test.mjs` after changing prices or rules.

The 12 industry demos at `/industries/<slug>` are working concept sites for made-up businesses. Each has its own look and features in `_build/demo-sites/<slug>.mjs`; the Aggrandize bar and closing band come from `_build/demo-sites/_shell.mjs`, and shared behaviour from `assets/demos/demo.js`. Nothing typed into a demo is sent or saved, and every demo says it isn't a real business.

Demo photos are CC BY 2.0, so each needs an entry in `_build/demo-sites/_photos.mjs`, which builds the photo credits page. The tile and share images (`assets/demos/img/og-<slug>.jpg`) are 1200×630 screenshots: retake one if you change the top of that demo.

## Deployment

- `vercel.json` sets `cleanUrls: true`, so `/services.html` is served at `/services`, etc.
- Set `RESEND_API_KEY`, `FROM_EMAIL`, and `NOTIFY_EMAIL` as environment variables in the Vercel project for the forms to send mail.
