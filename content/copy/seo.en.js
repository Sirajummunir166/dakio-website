// Structured-data copy — English. Feeds lib/seo.js (Organization,
// SoftwareApplication, BreadcrumbList names, FAQPage entries).

const seo = {
  home: "Home",

  organizationDescription:
    "Dakio runs a whole business in one app: website, orders, customers, couriers, bookings and payments, with Nova, an AI CEO, working in every part. Made in Bangladesh, open to businesses everywhere.",

  applicationDescription:
    "One app for shops and service businesses, with Nova, an AI CEO: website, inbox, orders, bookings, customer pages and money. In Bangladesh, bKash, Nagad, couriers and cash on delivery are built in.",

  // FALLBACK ONLY — the emitted offers come from the live catalogue
  // (lib/harmonyPackages.js#getPackageOffers). The withdrawn Starter tier is gone: a
  // schema.org Offer at price 0 is a rich-result promise Google keeps showing.
  offers: [
    { name: "Start", price: "0", priceCurrency: "BDT", description: "No monthly fee. 5% of the product price when an order Dakio brought is delivered." },
    { name: "Business", price: "6990", priceCurrency: "BDT", description: "৳6,990/month, or ৳59,880 once a year. No commission on any order." },
  ],

  pageNames: {
    "/": "Home",
    "/harmony": "Dakio Harmony",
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

  switchFaq: [
    ["Will my Google ranking break?", "No — every old URL gets a permanent redirect to its new home, and your domain stays yours. Rankings follow the redirects."],
    ["What happens to my theme?", "Themes don't transfer between platforms — instead you rebuild in Store Studio in an afternoon: theme gallery, your brand colors, Bangla fonts, no developer."],
    ["Am I locked in?", "No contract, monthly billing, and your data (products, customers, orders) exports to CSV anytime. We keep you by being better, not by holding the door."],
  ],
};

export default seo;
