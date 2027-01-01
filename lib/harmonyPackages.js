// The two packages, with Business and the credit packs from the live catalogue
// (lib/plans.js), so a price changed in the admin app changes here too. "Start"
// has no price to fetch: it is the 5% on delivered orders (lib/harmony.js).
//
// Taka only. Dollar prices are off site-wide today (lib/region.js#PADDLE_ON);
// before they come back, these pages need a dollar set as well.

import { fetchCatalogue } from "./plans";
import { tierOf, FALLBACK_PLANS } from "./compare";
import { fill, joined, taka } from "./harmony";
import bn from "../content/copy/harmony.bn";
import en from "../content/copy/harmony.en";

const COPY = { bn: joined(bn), en };
export const harmonyCopy = lang => COPY[lang] || COPY.en;

const FALLBACK_PACKS = [
  { service: "nova.task", quantity: 2500, price: 250 },
  { service: "nova.task", quantity: 10000, price: 900 },
  { service: "nova.task", quantity: 30000, price: 2400 },
];

const isBusiness = p => tierOf(p) === "business";

export async function getPackages(lang = "en") {
  const live = await fetchCatalogue(lang);
  const fallback = FALLBACK_PLANS.find(isBusiness);
  const plan = live?.plans.find(isBusiness) || fallback;
  const monthly = plan.prices?.MONTHLY?.amount || fallback.prices.MONTHLY.amount;
  const yearly = plan.prices?.YEARLY?.amount || monthly * 12;
  const packs = (live?.packs || []).filter(p => p.service === "nova.task" && p.price > 0);
  const t = plan.table || fallback.table;
  return {
    code: plan.code,
    monthly,
    yearly,
    perMonth: Math.round(yearly / 12),
    credits: t.monthly.novaCredits,
    minutes: t.monthly.voiceMinutes,
    users: t.limits.maxUsers,
    packs: (packs.length ? packs : FALLBACK_PACKS)
      .map(p => ({ qty: p.quantity, price: p.price }))
      .sort((a, b) => a.qty - b.qty),
  };
}

/** The offers Google reads: the free start and Business, never a withdrawn plan. */
export async function getPackageOffers(lang = "en") {
  const c = harmonyCopy(lang).pricing;
  const p = await getPackages(lang);
  return [
    { name: c.startPlan.name, price: "0", priceCurrency: "BDT", description: c.startPlan.sub },
    { name: c.business.name, price: String(p.monthly), priceCurrency: "BDT", description: fill(c.business.subYear, { total: taka(lang, p.yearly) }) },
  ];
}
