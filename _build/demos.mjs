// Real industry-demo data, ported from the previous site's lib/demos.js.
// Each demo is a fictional concept business — invented name, no real
// brands/people/testimonials/stats — used to show what a site in that
// industry could look like. Kept as a lightweight single-page template per
// demo (hero + pitch + bullets + a simple mock), not the old deep
// multi-section microsite, since these are concept pages, not the
// portfolio centrepiece (that's OKUHLE + the home page itself).

export const DEMOS = [
  {
    slug: "restaurant-bakery",
    name: "Restaurant / Bakery",
    category: "Hospitality",
    pitch: "A visual, gallery-led site built around how people actually order food.",
    bullets: [
      "Menu with prices, front and centre",
      "Gallery that sells the food itself",
      "One-tap WhatsApp ordering flow",
    ],
    accentRgb: "169, 130, 60",
    externalHref: "/work/hearth-and-crumb",
  },
  {
    slug: "salon-beauty",
    name: "Salon & Beauty",
    category: "Beauty",
    pitch: "A booking-first site that shows off your work and makes booking effortless.",
    bullets: [
      "Service & price list, organised by category",
      "Gallery that shows off real work",
      "One-tap booking via WhatsApp",
    ],
    accentRgb: "196, 93, 122",
  },
  {
    slug: "trades-construction",
    name: "Trades & Construction",
    category: "Trades",
    pitch: "A site that gets you trusted quote requests, not just phone calls.",
    bullets: [
      "Emergency call-out bar for urgent jobs",
      "Request-a-quote form that collects the details upfront",
      "Project gallery that proves the work",
    ],
    accentRgb: "191, 110, 48",
  },
  {
    slug: "auto-mechanic",
    name: "Auto / Mechanic",
    category: "Trades",
    pitch: "A site that makes booking a service as easy as booking anything else.",
    bullets: [
      'Services with upfront "from R" pricing',
      "Booking form that asks for make, model & year",
      "Brands serviced, hours & after-hours note",
    ],
    accentRgb: "71, 97, 115",
  },
  {
    slug: "law-accounting",
    name: "Law & Accounting",
    category: "Professional",
    pitch: "A site that reads as credible to a client deciding who to trust with their matter.",
    bullets: [
      "Practice areas laid out clearly",
      "Team bios that build confidence",
      "Consultation booking with a date picker",
    ],
    accentRgb: "40, 58, 82",
  },
  {
    slug: "bnb-guesthouse",
    name: "B&B / Guesthouse",
    category: "Hospitality",
    pitch: "A site built to win direct bookings instead of paying commission to booking sites.",
    bullets: [
      "Room cards with rates & amenities",
      "Availability enquiry form (dates & guests)",
      "A clear case for booking direct",
    ],
    accentRgb: "176, 108, 73",
  },
  {
    slug: "education",
    name: "Education",
    category: "Education",
    pitch: "A reassuring site for parents choosing a creche, tutor, or small school.",
    bullets: [
      "Programmes laid out by age group",
      "A daily routine parents can picture",
      "Enrolment enquiry form built in",
    ],
    accentRgb: "47, 122, 115",
  },
  {
    slug: "church-npo",
    name: "Church / NPO",
    category: "Community",
    pitch: "A welcoming site that makes it easy to visit, get involved, and stay informed.",
    bullets: [
      "Service times & upcoming events",
      "Volunteer sign-up built in",
      "A newsletter signup for your community",
    ],
    accentRgb: "107, 70, 110",
  },
  {
    slug: "photographer-events",
    name: "Photographer / Events",
    category: "Creative",
    pitch: "A portfolio-led site that lets the work speak for itself.",
    bullets: [
      "Portfolio grid with a lightbox view",
      "Packages with clear inclusions",
      "Enquiry form built around your event date",
    ],
    accentRgb: "120, 100, 60",
  },
  {
    slug: "gym-fitness",
    name: "Gym / Fitness",
    category: "Health & Fitness",
    pitch: "A site that gets people off the fence and into a free trial.",
    bullets: [
      "Class timetable at a glance",
      "Membership plans with clear pricing",
      "A free-trial CTA that's hard to ignore",
    ],
    accentRgb: "163, 54, 54",
  },
  {
    slug: "retail-store",
    name: "Retail / Online Store",
    category: "Retail",
    pitch: "What our E-Commerce package looks like: browse, cart, and a clear checkout.",
    bullets: [
      "Illustrated product grid with category filters",
      "A real cart drawer, built to feel instant",
      "A concept checkout — no real orders taken",
    ],
    accentRgb: "46, 125, 90",
  },
  {
    slug: "health-wellness",
    name: "Health & Wellness",
    category: "Health & Fitness",
    pitch: "A reassuring, professional site for a practice built on trust.",
    bullets: [
      "Services listed without overselling",
      "Practitioner profiles",
      "Appointment request form built in",
    ],
    accentRgb: "90, 120, 100",
  },
];
