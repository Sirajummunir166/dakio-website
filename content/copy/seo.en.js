// Structured-data copy — English. Feeds lib/seo.js (Organization,
// SoftwareApplication, BreadcrumbList names, FAQPage entries).

const seo = {
  home: "Home",

  organizationDescription:
    "Dakio runs a whole business in one app: website, orders, customers, couriers, bookings and payments, with Nova, an AI CEO, working in every part. Made in Bangladesh, open to businesses everywhere.",

  applicationDescription:
    "One app for shops and service businesses, with Nova, an AI CEO: website, inbox, orders, bookings, customer pages and money. In Bangladesh, bKash, Nagad, couriers and cash on delivery are built in.",

  // FALLBACK ONLY — the emitted offers come from the live catalogue
  // (lib/plans.js#getJsonLdOffers). The withdrawn Starter tier is gone: a
  // schema.org Offer at price 0 is a rich-result promise Google keeps showing.
  offers: [
    { name: "Growth", price: "2990", priceCurrency: "BDT", description: "৳2,990/month · Nova Operator, 5,000 Nova credits/month, Grow Suite, Supplier Network." },
    { name: "Business", price: "6990", priceCurrency: "BDT", description: "৳6,990/month · Nova with voice, 15,000 Nova credits/month, voice minutes, playbooks." },
  ],

  pageNames: {
    "/": "Home",
    "/nova": "Nova",
    "/store": "The Complete Store",
    "/store-studio": "Store Studio",
    "/grow": "Grow Suite",
    "/ads": "Ads Gallery",
    "/front-office": "Front Office",
    "/switch": "Switch to Dakio",
    "/shops": "For shops",
    "/services": "For services",
    "/calls": "Dakio Calls",
    "/pricing": "Pricing",
    "/about": "About",
    "/blog": "Blog",
    "/contact": "Contact",
    "/developers": "Developers",
    "/templates": "Templates",
  },

  pricingFaq: [
    ["Why not unlimited AI?", "Nova does real work on real compute — unlimited would mean either fake AI or hidden throttling. We'd rather sell you an honest meter with receipts than a soft lie."],
    ["What happens when my credits run out?", "Nova warns you before they do. When the plan’s credits are used and you have no pack, Nova’s own work (posts, the brief, follow-ups) rests first and customers still get replies for a short while. After that, new messages wait and are answered once you top up (৳250 / 2,500 credits) or the month resets. Nothing is lost, and you can reply by hand the whole time."],
    ["What do couriers cost?", "Per-delivery, passed through at the courier's rate (Steadfast, Pathao, RedX) on every plan — we don't mark up shipping."],
    ["I'm not in Bangladesh. Can I use Dakio?", "Yes. Outside Bangladesh you pay in US dollars by card or PayPal. Your inbox, Nova, bookings and customer records work everywhere today; the online store checkout and courier partners are Bangladesh only for now and come to more countries next."],
  ],

  switchFaq: [
    ["Will my Google ranking break?", "No — every old URL gets a permanent redirect to its new home, and your domain stays yours. Rankings follow the redirects."],
    ["What happens to my theme?", "Themes don't transfer between platforms — instead you rebuild in Store Studio in an afternoon: theme gallery, your brand colors, Bangla fonts, no developer."],
    ["Am I locked in?", "No contract, monthly billing, and your data (products, customers, orders) exports to CSV anytime. We keep you by being better, not by holding the door."],
  ],
};

export default seo;
