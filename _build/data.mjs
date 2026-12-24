// Single source of truth for business facts used across the generated site.
// Edit here, not in individual page files — the generator reads this module.

export const SITE_URL = "https://www.aggrandizeweb.co.za";

export const COMPANY = {
  tradingName: "Aggrandize Web Co.",
  legalLine: "Asanda Richard Radebe t/a Aggrandize Web Co.",
  legalStatus: "Sole proprietor. No company registration or VAT number.",
  tagline: "Refined presence for ambitious business.",
  heroHeadline: "Websites built to convert.",
  intro:
    "A one-person web design studio in Pietermaritzburg, building fast, mobile-first websites for small businesses that want to look as good online as they do in person.",
  email: "aggrandizewebco@gmail.com",
  whatsapp: "27746136184",
  whatsappDisplay: "+27 74 613 6184",
  whatsappMessage: "Hi Aggrandize, I'd like to talk about a website for my business.",
  city: "Pietermaritzburg",
  areasServed: ["Pietermaritzburg", "Scottsville", "Edendale", "Hayfields", "Pelham"],
  instagram: "https://www.instagram.com/aggrandizewebco/",
  facebook: "https://www.facebook.com/profile.php?id=61594242706714",
  responseTime: "within one business day",
  paymentNote: "Pay your deposit online with PayFast, or by EFT.",
  foundingSpotsRemaining: 4,
  foundingOffer:
    "15% off your package, or a free add-on — and your maintenance rate locked for life.",
  // Real end date as it should read, e.g. "31 January 2027". Hidden while null.
  foundingOfferEnds: "31 January 2027",
};

export const FOUNDER = {
  name: "Asanda Richard Radebe",
  title: "Founder, Aggrandize Web Co.",
  bio: "I build every site myself — no hand-offs, no account managers, no outsourcing. You deal with the person actually writing the code, from the first call to the day it goes live, and every call after that.",
  reason:
    "I started Aggrandize Web Co. because too many small businesses in Pietermaritzburg were stuck with outdated sites, or none at all, while paying agency prices for neither speed nor attention. One person, done properly, beats a hand-off every time.",
  photo: "/assets/img/founder.jpg",
};

export const SELLING_POINTS = [
  "Mobile-first, every time",
  "Fast-loading sites",
  "One person, start to finish",
  "No hand-offs",
  "Own your code outright",
  "No lock-in",
];

export const SERVICES = [
  {
    name: "Website Design & Build",
    pitch: "A custom site designed around your business, not a template stretched to fit.",
  },
  {
    name: "E-Commerce",
    pitch: "A store that actually sells — catalogue, cart and checkout, built to convert.",
  },
  {
    name: "Maintenance & Care",
    pitch: "Ongoing edits, checks and peace of mind once your site is live.",
  },
];

export const PACKAGES = [
  {
    id: "starter",
    name: "Starter Site",
    price: "R4,000",
    delivery: "1–2 weeks",
    description: "A clean, professional site to get a small business online properly.",
    features: ["1–3 pages", "Mobile-responsive", "Contact form", "Basic SEO"],
    featured: false,
  },
  {
    id: "business",
    name: "Business Site",
    price: "R8,500",
    delivery: "3–4 weeks",
    description: "A custom-designed site with room to show off your work and win trust.",
    features: ["5–7 pages", "Custom design", "Gallery / portfolio", "Contact form", "Full SEO"],
    featured: true,
  },
  {
    id: "ecommerce",
    name: "E-Commerce Site",
    price: "R18,000",
    priceNote: "introductory rate",
    delivery: "4–6 weeks",
    description: "Everything in the Business package, plus a store that takes payment.",
    features: ["Everything in Business", "Product catalogue", "Cart", "Checkout"],
    featured: false,
  },
];

export const ADD_ONS = [
  { id: "logo", name: "Logo Design", price: "R1,000" },
  { id: "copywriting", name: "Copywriting", price: "R1,500" },
  { id: "extra-page", name: "Extra Page", price: "R650", max: 10 },
];

export const NOT_INCLUDED = [
  "Domain registration",
  "Third-party subscriptions or platform fees (e.g. Shopify, paid plugins, premium fonts)",
  "Stock photography",
  "Ongoing hosting after launch (available through a maintenance plan)",
];

export const PRICING_PROMISE = "Fixed prices. No hourly billing, no surprises.";

export const MAINTENANCE_PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: "R250",
    period: "/mo",
    features: [
      "Hosting & domain management",
      "Security updates",
      "Uptime monitoring",
      "Reply within 5 business days",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    price: "R400",
    period: "/mo",
    features: [
      "Everything in Basic",
      "Up to 3 small content edits / month",
      "Reply within 3 business days",
    ],
    featured: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: "R650",
    period: "/mo",
    features: [
      "Everything in Standard",
      "Up to 6 small content edits / month",
      "Monthly performance & SEO check",
      "Light Google Business Profile upkeep",
      "48-hour priority reply",
    ],
  },
];

export const MAINTENANCE_NOTE = "Prepay annually and get 1 month free (roughly an 8% discount).";

export const MAINTENANCE_TERMS = "Month-to-month. Cancel any time with 30 days’ written notice. You own your site outright, with no lock-in.";

export const SMALL_EDIT_DEFINITION =
  'A "small content edit" is a quick change — updating text, swapping an image, changing prices, or adding a short news item — that takes roughly 30 minutes or less. New pages (see the Extra Page add-on), redesigns, and new features are quoted separately. Unused edits don’t roll over.';

export const PROCESS_STEPS = [
  {
    step: "01",
    name: "Discover",
    description:
      "A short call to understand your business, your customers, and what the site needs to do for you.",
  },
  {
    step: "02",
    name: "Build",
    description:
      "I design and build the site, checking in with you at key points rather than disappearing for weeks.",
  },
  {
    step: "03",
    name: "Launch",
    description:
      "The site goes live on your domain, you get a walkthrough, and you own the code outright from day one.",
  },
];

export const WHY_CHOOSE_US = [
  "Own your code outright",
  "No lock-in",
  "Direct access to the person building it",
  "Fully custom — never a stretched template",
  "From R4,000 once-off",
  "Starter sites in 1–2 weeks, Business sites in 3–4",
];

export const PORTFOLIO = [
  {
    slug: "okuhle",
    name: "OKUHLE",
    tagline: "A live client site built from the ground up.",
    url: "https://ohyokuhle.co.za",
    image: "/assets/img/work/okuhle-site.webp",
    // The client's own words only: { quote: "...", author: "..." }. Hidden while null.
    testimonial: null,
  },
  {
    slug: "asanda-khaira-consulting",
    name: "Asanda Khaira Consulting",
    tagline: "A live client site built from the ground up.",
    url: "https://asandakhaira.com",
    image: "/assets/img/work/asanda-khaira-site.webp",
  },
  {
    slug: "richie-r-projects",
    name: "Richie-R Projects",
    tagline: "A live client site built from the ground up.",
    url: "https://richierprojects.com",
    image: "/assets/img/work/richie-r-projects-site.webp",
  },
];

export const COMPARISON_TABLE = {
  note: "Traditional agency figures are general market estimates for small-business sites in South Africa, not quotes from a specific agency — actual pricing and timelines vary widely.",
  columns: ["Aggrandize Web Co.", "DIY Website Builders (Wix/GoDaddy)", "Traditional Web Agency"],
  rows: [
    {
      label: "Ownership of your code",
      values: ["Yes — you own it outright", "No — you're locked into their platform", "Varies — often yes, but slower to get"],
    },
    {
      label: "Monthly platform lock-in",
      values: ["No — host anywhere once built; maintenance plan is opt-in", "Yes — stop paying, your site goes down", "Sometimes"],
    },
    {
      label: "Direct access to the person building your site",
      values: ["Yes, always", "No support relationship", "Often no — account managers in between"],
    },
    {
      label: "Custom design vs. template",
      values: ["Fully custom", "Template-based", "Custom, but slower and pricier"],
    },
    {
      label: "Typical starting price for a small business site",
      values: ["R4,000 once-off", "Cheap upfront, but recurring monthly fees add up over time", "Typically R8,000–R15,000+, as a general market estimate"],
    },
    {
      label: "Typical turnaround",
      values: ["1–2 weeks for a Starter Site, 3–4 weeks for a Business Site", "Do it yourself — timeline depends on you", "Often 6–12+ weeks, as a general market estimate"],
    },
  ],
};

// Short version for the home page. Every answer restates the Terms, so change
// both together.
export const HOME_FAQS = [
  {
    question: "How much is the deposit?",
    answer: "50% to start and 50% on completion. You can pay the deposit in the cart through PayFast, or by EFT. Work begins once the deposit clears, and the balance is paid before your site goes live.",
  },
  {
    question: "How many revisions do I get?",
    answer: "Two rounds, each sent as one consolidated list. Anything beyond that is quoted before I start on it.",
  },
  {
    question: "Who pays for the domain and hosting?",
    answer: "You pay the domain registrar directly. Hosting after launch isn't part of the package price, but every maintenance plan includes it, from R250 a month.",
  },
  {
    question: "Who supplies the photos and text?",
    answer: "You do: your wording, your images and permission to use them. Stock photography isn't included in the package price.",
  },
  {
    question: "How long will it take?",
    answer: "A Starter Site takes 1–2 weeks, a Business Site 3–4 weeks and an E-Commerce Site 4–6 weeks. The clock starts when I have your deposit and your content.",
  },
];

export const FAQS = [
  {
    question: "How much does a website cost?",
    answer: `${PRICING_PROMISE} Starter Site is R4,000 (once-off), Business Site is R8,500 (once-off), E-Commerce Site is R18,000 (introductory rate). Full breakdown, add-ons, and maintenance plans are on our Services &amp; Pricing page.`,
  },
  {
    question: "How long does a project take?",
    answer: "Starter: 1–2 weeks, Business: 3–4 weeks, E-Commerce: 4–6 weeks, starting once we receive your deposit and the content we need from you. Delays in content or feedback extend the timeline.",
  },
  {
    question: "Do you offer e-commerce?",
    answer: "Yes. The E-Commerce Site package includes a full product catalogue, cart, and secure checkout, built on top of everything in the Business Site package. It's currently offered at an introductory rate for our first clients.",
  },
  {
    question: "What do I need to provide?",
    answer: "Your content, images, and feedback, within a reasonable time — the fewer delays on your side, the faster we can launch. You'll need to confirm you own or have permission to use everything you send us.",
  },
  {
    question: "Do you handle hosting and my domain?",
    answer: "Domain registration and ongoing hosting aren't included in a package price. After launch, hosting and domain management are included in every maintenance plan, starting with Basic at R250/mo, so you don't have to deal with it yourself. Domain registration fees are paid separately to the registrar.",
  },
  {
    question: "How many rounds of revisions do I get?",
    answer: "2 rounds of revisions per project, each submitted as one consolidated list rather than piecemeal. Further revisions beyond that are quoted separately.",
  },
  {
    question: "What if I need changes after launch?",
    answer: "That's what the maintenance plans are for. Basic covers hosting, security, and uptime monitoring. Standard and Premium both include a set number of small content edits each month; Premium adds a monthly performance &amp; SEO check, light Google Business Profile upkeep, and 48-hour priority turnaround. You can also request one-off changes any time — just get in touch.",
  },
  {
    question: "How does payment work?",
    answer: "Add a package to your cart and pay the 50% deposit online through PayFast. If you'd rather pay by EFT, ask me and I'll email you the banking details, which are never posted on the site. The balance is due before launch. Maintenance plans are billed monthly, with a discount if you prepay annually.",
  },
  {
    question: "How do you handle my personal information?",
    answer: `In line with POPIA — we only use your details to respond to your enquiry, deliver your project, and (if you're a client) keep required financial records. See our <a href="/privacy">Privacy Policy</a> for the full breakdown of what we collect, why, and your rights.`,
  },
  {
    question: "What if I'm not tech-savvy?",
    answer: "That's the point of working with a small studio — you deal directly with the person building your site, in plain language, from the first message to launch and beyond. No jargon, no ticket queues.",
  },
];

