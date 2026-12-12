// Pricing copy — English.

import Mark from "../../components/Mark";

export const MONO = {
  heroBadge: "৳ TAKA PRICING FOR BANGLADESH",
  // Outside Bangladesh (lib/region.js): the dollar page's badge and strip.
  heroBadgeIntl: "US DOLLAR PRICING · TAX ADDED WHERE IT APPLIES",
  planLevels: ["NOVA ADVISOR", "NOVA AI CEO", "NOVA AI CEO + VOICE"],
  meterKicker: "THE METER, IN PLAIN WORDS",
  perTask: "USES CREDITS",
  voiceMinutes: "= NOVA MINUTES",
  runOut: "WHEN CREDITS RUN OUT",
  draftMode: "PLAN CREDITS USED UP",
  anchorKicker: "THE REAL COMPARISON",
  anchorFoot: "PREMIUM WORK · REASONABLE TAKA · WE’RE NOT THE CHEAPEST, WE’RE THE BEST HIRE",
  switchKicker: "COMING FROM SHOPIFY?",
  ctaStrip: "PAY IN TAKA · bKASH, NAGAD OR CARD · YOUR DATA EXPORTS ANYTIME",
  ctaStripIntl: "PAY BY CARD OR PAYPAL · BILLED IN USD · CANCEL ANYTIME · YOUR DATA EXPORTS ANYTIME",
};

const pricing = {
  meta: {
    // The description is replaced by live prices when the API answers (lib/plans.js).
    title: "Dakio Pricing: Plans in Taka, AI CEO Included",
    description:
      "Free forever. Growth from ৳1,990 a month on yearly, Business from ৳4,990. Every plan includes Nova. No hidden fees, courier rates passed through.",
  },

  hero: {
    h1: (
      <>
        Your whole back office, for less than <Mark bottom={6} height={14}>one employee</Mark>.
      </>
    ),
    sub: "A shop assistant costs ৳12,000 a month and works ten hours. Nova works around the clock, in every plan.",
  },

  plansNote: "Courier deliveries are billed per shipment on all plans.",
  demo: "Just looking? See Dakio running",

  // The comparison table (DAKIO_GROWTH_SYSTEM.md §25.1, lib/compare.js). Labels
  // per kind of business where they differ: `shop` and `svc`.
  compare: {
    kindLabel: "Show it for",
    kinds: { shop: "Shops", svc: "Services" },
    popular: "Most stores choose this",
    startFree: "Start free",
    diamondNote: "Business: autopilot",
    tiers: {
      free: { tag: "Start", line: "Your store, live today." },
      growth: { tag: "You run it", line: "Nova answers. You decide." },
      business: { tag: "Autopilot", line: "Nova runs it for you." },
    },
    rows: {
      store: { shop: "Your store", svc: "Your booking site" },
      products: { shop: "Products", svc: "Services" },
      orders: { shop: "Orders a month", svc: "Bookings a month" },
      team: { shop: "Team", svc: "Staff calendars" },
      pos: { shop: "Shop counter (POS)", svc: "Quotes and invoices" },
      answers: "Nova answers",
      acts: "Nova acts on its own",
      followUps: { shop: "Follow-ups and cart recovery", svc: "Books in chat, sends reminders" },
      orderShield: { shop: "Confirmation calls", svc: "Chases no-shows" },
      whatsapp: { shop: "WhatsApp order updates", svc: "WhatsApp booking updates" },
      brief: "Daily brief with actions",
      marketing: "Marketing",
      adImages: "Ad images",
      aiWriting: { shop: "AI product writing", svc: "AI service writing" },
      adVideos: "Ad videos",
      money: "Money",
      talk: "Talk to Nova",
      calls: "Calls",
      callMinutes: "Call minutes a month",
      callReport: "Recorded, written down, weekly report",
      callCoaching: "Coaching on every call",
      monthly: "Every month you get",
      credits: "Nova credits",
      sms: "SMS",
      voice: "Nova voice minutes",
      storage: "Media storage",
      ownDomain: "Own domain",
      answersOn: "Nova answers on",
      webchat: "Website chat",
      creditsMonth: "Nova credits a month",
      topups: "Top-ups",
    },
    v: {
      unlimited: "Unlimited",
      subdomain: "Dakio subdomain, all templates",
      ownDomain: "Your own domain, no Dakio badge",
      dropship: "dropship",
      upTo: "up to",
      ownerOnly: "Owner only",
      withHr: "with HR",
      oneChannel: "One channel",
      everyChannel: "Every channel",
      everyChannelChat: "Every channel + website chat",
      everyChannelComments: "Every channel, website chat + comments",
      threeAMonth: "3 a month",
      moneyBasic: "This month's P&L",
      moneyFull: "Full accounting",
      moneyPro: "Full accounting + profit per order and per ad",
      topups: "Credits, SMS",
      everyChannelPlusComments: "Every channel + comments",
      topupsVoice: "Credits, SMS, voice minutes",
      callsPhone: "Call list, from your phone",
      callsDakio: "Through Dakio, recorded",
    },
  },

  meter: {
    h2: "What’s a Nova credit?",
    p: "A credit measures the work Nova really did. A short reply takes a few credits, a long job takes more. Your ledger shows every one and what it was for.",
    chips: ["Customer reply answered", "Listing written from a photo", "Ad creative generated", "Abandoned cart recovered", "Reorder drafted"],
    voiceChip: "Voice call",
    draft: {
      h3: "Nova warns you early. Your customers are the last to wait.",
      quote: "“Your plan’s credits are used up. I’ve rested my own work, the posts and the morning brief, and I’m still answering your customers for a short while. After that, new messages wait until you top up or the month resets.”",
      topUp: "Top up · ৳250 / 2,500 credits",
      wait: "Wait for reset",
      note: "Messages that waited are answered the moment credits return, and you can reply by hand the whole time. Honest billing is the same product as honest AI.",
    },
  },

  anchor: {
    h2: (
      <>
        Don’t compare us to software.<br />Compare us to payroll.
      </>
    ),
    employee: {
      title: "One shop assistant",
      price: "৳12,000",
      per: "/month",
      lines: ["10 hours a day, 6 days a week", "Knows one job", "Needs training, leave, supervision"],
    },
    nova: {
      title: "Nova — Acting CEO",
      price: "৳4,990",
      per: "/month, Business yearly",
      lines: ["24/7 — nights, Eid, monsoon", "Messenger, Instagram, WhatsApp and website chat", "Every action receipted & undoable"],
    },
  },

  // `{price}` is Growth's per-month price on the period the page opens on (lib/plans.js).
  switchStrip: {
    stack: "Their stack: ≈ ৳16,500/mo.",
    ours: "Dakio Growth: {price} a month, CEO included.",
    price: "৳1,990",
    cta: "See the full math",
  },

  faq: {
    h2: "Fair questions.",
    items: [
      { q: "Is Free really free forever?", a: "Yes. No card, no time limit. Your store stays open and keeps selling within Free's limits." },
      { q: "What is the autopilot trial?", a: "14 days of Business, once. When your store is ready, you start it. It never starts by itself." },
      { q: "Monthly or yearly?", a: "Monthly is the full price. Yearly saves up to ৳24,000." },
      { q: "Can I use an influencer code?", a: "Yes, on yearly plans. The code's percent is your total saving for the year, not added on top of the yearly price." },
    ],
  },

  cta: {
    h2: "Your store. Your CEO. Today.",
    primary: "Open your store",
    secondary: "Book a free demo",
  },
};

export default pricing;
