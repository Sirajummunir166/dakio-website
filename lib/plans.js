import pricingEn from "../content/copy/pricing.en";
import pricingBn from "../content/copy/pricing.bn";
import homeEn from "../content/copy/home.en";
import homeBn from "../content/copy/home.bn";

/**
 * The pricing page's numbers, fetched from the API instead of typed here.
 *
 * WHY. Until Stage 12 this site hand-wrote its plan cards in
 * `content/copy/pricing.en.js`, the signup screen hand-wrote a different set of
 * numbers, and SSLCommerz charged a third set from a JS constant. A customer
 * could read ৳1,490 here and be charged ৳14,950 at the till. Now the founder
 * edits a price once in the admin app and this page, the signup picker and the
 * gateway all move together, with no deploy.
 *
 * FALLBACK IS THE COMMITTED PLANS, NOT AN ERROR. If the API is unreachable (a
 * Railway restart during a Vercel build, a network blip on revalidate) the
 * pricing page renders from lib/compare.js#FALLBACK_PLANS and marks the result
 * `live: false`. A marketing
 * page that renders yesterday's prices is a small problem; one that renders an
 * empty pricing section, or fails the build, is a much bigger one. The tradeoff
 * is stated here because it is the reason a stale price can appear at all.
 *
 * ISR: 5 minutes. Short enough that a founder who changes a price and reloads
 * the page sees it, long enough that the API is not serving the pricing page on
 * every request.
 */

const API_BASE = process.env.DAKIO_API_URL || "https://dakio-api-production.up.railway.app";
const STATIC = { en: pricingEn, bn: pricingBn };
const STATIC_HOME = { en: homeEn, bn: homeBn };

import { NUM, tk, money, pricesIn } from "./money";
import { buildCompare, tierOf, FALLBACK_PLANS } from "./compare";

/**
 * The Nova capability chip, derived from what the plan actually grants.
 *
 * The committed copy carried three fixed labels indexed by card POSITION
 * (`mono.planLevels[i]`). With the free tier withdrawn there are two public
 * plans, so position 0 became Growth and Growth would have been labelled
 * "ADVISOR" — describing it as read-only when it is the plan that lets Nova act.
 * Reading the entitlement map instead means the chip cannot contradict the
 * product.
 */
function novaLevel(plan, lang) {
  const has = (k) => (plan.features || []).includes(k);
  const en = has("novaVoice") || has("seasonalPlaybooks")
    ? "NOVA AI CEO + VOICE"
    : has("novaOperator")
      ? "NOVA AI CEO"
      : "NOVA ADVISOR";
  if (lang !== "bn") return en;
  return {
    "NOVA AI CEO + VOICE": "NOVA AI সিইও + ভয়েস",
    "NOVA AI CEO": "NOVA AI সিইও",
    "NOVA ADVISOR": "NOVA উপদেষ্টা",
  }[en];
}

/** Interval → the copy this site prints, per language, priced with `tk` (one currency). */
const phrasesWith = (tk) => ({
  en: {
    perMonth: "/month",
    billedMonthly: "billed monthly",
    billedYearly: (amount) => `billed ${tk(amount)}/year`,
    noYearly: "monthly billing",
    freeLine: "Or start free, forever",
    choose: (name) => `Choose ${name}`,
    free: "Free",
    forever: "forever",
    noCard: "no card needed",
    annualEq: (perMonth, pct) => `or ${tk(perMonth)}/month billed yearly${pct > 0 ? ` · save ${pct}%` : ""}`,
  },
  bn: {
    perMonth: "/মাস",
    billedMonthly: "মাসিক বিলিং",
    billedYearly: (amount) => `বার্ষিক ${tk(amount)} বিল`,
    noYearly: "মাসিক বিলিং",
    freeLine: "অথবা ফ্রি শুরু করুন, সারাজীবনের জন্য",
    choose: (name) => `${name} বেছে নিন`,
    free: "ফ্রি",
    forever: "সারাজীবন",
    noCard: "কার্ড লাগবে না",
    annualEq: (perMonth, pct) => `বার্ষিক বিলে মাসে ${tk(perMonth)}${pct > 0 ? ` · ${pct}% সাশ্রয়` : ""}`,
  },
});
const phrases = (lang, cur = "BDT") => { const all = phrasesWith(money(cur)); return all[lang] || all.en; };

/**
 * The billing periods the site sells: Monthly or Yearly only (§25.6, "two
 * choices make yearly obvious"). Existing 6-month stores keep renewing in the
 * app; the site never offers it.
 */
const PERIODS = [
  { key: "MONTHLY",  months: 1,  en: "Monthly",  bn: "মাসিক" },
  { key: "YEARLY",   months: 12, en: "Yearly",   bn: "বার্ষিক" },
];

const periodPhrasesWith = (tk) => ({
  en: {
    save: (pct) => `Save ${pct}%`,
    saveUpTo: (pct) => `Save up to ${pct}%`,
    billedEvery: (total, months) => months === 12 ? `billed ${tk(total)} once a year` : `billed ${tk(total)} every ${months} months`,
    youSave: (amount, months) => months === 12 ? `You save ${tk(amount)} a year` : `You save ${tk(amount)} every ${months} months`,
    vsMonthly: "vs. paying monthly",
    nudge: (amount, label) => label === "Yearly" ? `Pay yearly and save ${tk(amount)}` : `Pay for ${label} and save ${tk(amount)}`,
    best: "Best value",
    notSold: "Not sold on this period",
    launch: "Launch price for new stores",
  },
  bn: {
    save: (pct) => `${pct}% সাশ্রয়`,
    saveUpTo: (pct) => `${pct}% পর্যন্ত সাশ্রয়`,
    billedEvery: (total, months) => months === 12 ? `বছরে একবার ${tk(total)} বিল` : `প্রতি ${months} মাসে ${tk(total)} বিল`,
    youSave: (amount, months) => months === 12 ? `বছরে ${tk(amount)} সাশ্রয়` : `প্রতি ${months} মাসে ${tk(amount)} সাশ্রয়`,
    vsMonthly: "মাসিক পেমেন্টের তুলনায়",
    nudge: (amount, label) => `${label} নিলে ${tk(amount)} সাশ্রয়`,
    best: "সেরা ডিল",
    notSold: "এই মেয়াদে পাওয়া যায় না",
    launch: "নতুন স্টোরের লঞ্চ প্রাইস",
  },
});
const periodPhrases = (lang, cur = "BDT") => { const all = periodPhrasesWith(money(cur)); return all[lang] || all.en; };

/**
 * One plan's numbers for one period. The saving is measured against paying the
 * MONTHLY price for the same number of months — the comparison a shop owner
 * actually makes — not against `compareAt`, which is a hand-typed display
 * field that goes stale the moment the monthly price moves (it still said
 * ৳17,880 = 12 × ৳1,490 after Growth monthly went to ৳5,000).
 */
function periodView(plan, period, cur = "BDT") {
  const prices = pricesIn(plan, cur);
  const price = prices[period.key];
  if (!price) return null;
  const monthly = prices.MONTHLY?.amount ?? null;
  const launchTotal = launchTotalFor(plan, period, price.amount, cur);
  const total = launchTotal ?? price.amount;
  const perMonth = total / period.months;
  const fullPrice = monthly != null ? monthly * period.months : null;
  const saveAmount = fullPrice != null && period.months > 1 ? Math.max(0, fullPrice - total) : 0;
  const savePct = saveAmount > 0 ? Math.round((saveAmount / fullPrice) * 100) : 0;
  return { total, perMonth, months: period.months, monthly, saveAmount, savePct, launch: launchTotal != null, listTotal: price.amount };
}

/**
 * The launch price (DAKIO_GROWTH_SYSTEM.md §25.6): `launchPricePerMonth` × 12,
 * on yearly only. Same
 * rule as the API (dakio-api src/lib/launchPrice.js#launchAmount): taka only,
 * never monthly, and only when it is below the list price for that period, so
 * the page can never quote a launch price the checkout would not charge.
 * Null when it does not apply.
 */
const LAUNCH_PERIODS = ["YEARLY"];
function launchTotalFor(plan, period, listAmount, cur) {
  if (cur !== "BDT" || !LAUNCH_PERIODS.includes(period.key)) return null;
  const pm = Math.round(Number(plan?.launchPricePerMonth) || 0);
  if (!(pm > 0)) return null;
  const amount = pm * period.months;
  return amount < Number(listAmount) ? amount : null;
}

/**
 * Reshape one live plan into the props `PricingClient` already renders.
 *
 * The annual price is shown as its MONTHLY EQUIVALENT (৳14,900/yr reads as
 * ৳1,242/month) because that is the number a shop owner compares against a
 * salary, and it is how the page has always been written. The real amount
 * charged is spelled out underneath — showing only the divided figure would be
 * the kind of quiet half-truth this whole rework exists to remove.
 */
function toCard(plan, i, total, lang, cur = "BDT") {
  const P = phrases(lang, cur);
  const tk = money(cur);
  const prices = pricesIn(plan, cur);
  const monthly = prices.MONTHLY?.amount ?? null;
  const yearly = prices.YEARLY?.amount ?? null;
  const isFree = (monthly ?? 0) === 0 && !yearly;

  const yearlyPerMonth = yearly != null ? yearly / 12 : null;

  return {
    n: plan.name,
    code: plan.code,
    audience: plan.audience || "",
    prMo: isFree ? P.free : monthly != null ? tk(monthly) : yearly != null ? tk(yearly) : "—",
    prYr: isFree
      ? P.free
      : yearlyPerMonth != null
        ? tk(yearlyPerMonth)
        : monthly != null ? tk(monthly) : "—",
    sub: isFree ? P.forever : plan.tagline || P.perMonth,
    noteMo: isFree ? P.noCard : P.billedMonthly,
    noteYr: isFree
      ? P.noCard
      : yearly != null ? P.billedYearly(yearly) : P.noYearly,
    cta: P.choose(plan.name),
    feats: plan.bullets || [],
    trialDays: plan.trialDays || 0,
    level: novaLevel(plan, lang),
    /** The last card is the dark "full seat" one — the design's visual anchor. */
    dark: i === total - 1 && total > 1,
    pop: plan.badge === "popular",
    isFree,
    /** Per-period numbers for the tab row, keyed by interval. */
    periods: Object.fromEntries(PERIODS.map((pd) => [pd.key, periodView(plan, pd, cur)]).filter(([, v]) => v)),
  };
}

/**
 * The tab row: every period some plan is sold on, each with the best saving any
 * plan gets on it ("Save up to 75%"), plus the copy the cards print under it.
 * The longest period is the default — it is the one Dakio wants to sell, and a
 * visitor lands on the price they are most likely to buy.
 */
function periodTabs(livePlans, cards, lang, cur = "BDT") {
  const PP = periodPhrases(lang, cur);
  const tk = money(cur);
  const tabs = PERIODS
    .filter((pd) => cards.some((c) => c.periods[pd.key]))
    .map((pd) => {
      const pcts = cards.map((c) => c.periods[pd.key]?.savePct || 0).filter((x) => x > 0);
      const best = pcts.length ? Math.max(...pcts) : 0;
      const same = pcts.length === cards.length && pcts.every((x) => x === best);
      return {
        key: pd.key,
        months: pd.months,
        label: pd[lang] || pd.en,
        saving: best > 0 ? (same ? PP.save(best) : PP.saveUpTo(best)) : null,
        savePct: best,
      };
    });
  const longest = tabs.length ? tabs[tabs.length - 1].key : "MONTHLY";
  const bestKey = tabs.some((t) => t.savePct > 0) ? longest : null;
  const bestTab = tabs.find((t) => t.key === bestKey);

  // Every string the cards print, computed here: PricingClient is a client
  // component and cannot receive the phrase functions as props.
  for (const c of cards) {
    const nudgeView = bestKey ? c.periods[bestKey] : null;
    for (const [key, v] of Object.entries(c.periods)) {
      v.price = tk(v.perMonth);
      // Struck through only under a launch price: the yearly per-month it beats (§25.6).
      v.strike = v.launch ? tk(v.listTotal / v.months) : null;
      v.billed = v.months > 1 ? PP.billedEvery(v.total, v.months) : null;
      v.launchLine = v.launch ? PP.launch : null;
      v.save = v.saveAmount > 0 ? PP.youSave(v.saveAmount, v.months) : null;
      // The chip already says "You save ৳X" — beside it the percentage is just the number.
      v.saveBadge = v.savePct > 0 ? `−${v.savePct}%` : null;
      // On a short period, say what the long one would save — the reason to switch.
      v.nudge = key !== bestKey && nudgeView?.saveAmount > 0
        ? PP.nudge(nudgeView.saveAmount, bestTab.label)
        : null;
    }
  }
  return { tabs, defaultKey: longest, bestKey, bestLabel: PP.best, notSold: PP.notSold };
}

/**
 * The small "Or start free, forever" line under the home page's plan cards
 * (the pricing page has Free as its own column). Shown only when the catalogue
 * carries a Free plan.
 */
function freeOffer(free, lang) {
  if (!free) return null;
  return { line: phrases(lang).freeLine };
}

/** Top-up copy, from the real pack rows rather than a hardcoded "৳250 / 250 credits". */
function topUpLabel(packs, lang, cur = "BDT") {
  const pack = (packs || []).find((p) => p.service === "nova.task" && (cur === "BDT" || p.priceUsd != null));
  if (!pack) return null;
  const tk = money(cur);
  const amount = cur === "USD" ? pack.priceUsd : pack.price;
  return lang === "bn"
    ? `টপ আপ · ${tk(amount)} / ${NUM.format(pack.quantity)} ক্রেডিট`
    : `Top up · ${tk(amount)} / ${NUM.format(pack.quantity)} credits`;
}

/**
 * Fetch the live catalogue and merge it over the committed copy.
 *
 * Returns the SAME shape `PricingClient` already takes, so the view stays a pure
 * renderer and the fallback path is indistinguishable to it.
 */
/**
 * The one fetch. Every consumer on the site goes through here so the pricing
 * page, the home page cards and the JSON-LD offers can never disagree with each
 * other — they are three renderings of one payload, not three copies of a price.
 *
 * Returns `null` when the catalogue is unusable, which every caller reads as
 * "fall back to the committed copy".
 */
export async function fetchCatalogue(lang = "en") {
  let payload = null;
  try {
    const res = await fetch(`${API_BASE}/api/public/plans?lang=${lang}`, {
      next: { revalidate: 300 },
    });
    if (res.ok) payload = await res.json();
  } catch {
    // Swallowed on purpose — see the FALLBACK note at the top of this file. The
    // build must not fail because the API was briefly unavailable.
  }
  // A plan earns a card only if a visitor can buy it (a price above zero).
  // A package with no price is not a card at all, and an invite-only package
  // has nothing a visitor could press. The `trial` package (the autopilot trial,
  // started from inside the app, §25.3) is never shown on the site.
  const onSale = (p) => Object.values(p.prices || {}).some((v) => v?.amount > 0);
  const all = (payload?.plans || []).filter((p) => p.code !== "trial");
  const plans = all.filter((p) => ((p.bullets || []).length > 0 || p.prices) && onSale(p));
  if (plans.length === 0) return null;
  // The Free plan (code launch_free, named "Free"): a priceless package. On
  // /pricing it is the first column of the comparison table.
  const free = all.find((p) => p.code === "launch_free" && !onSale(p))
    || all.find((p) => /^free$/i.test(p.name || "") && !onSale(p) && !(p.trialDays > 0))
    || null;
  return { ...payload, plans, free };
}

/**
 * The search-result description, from live prices. The committed sentence
 * quoted "Growth ৳1,490/mo, Business ৳3,990/mo" — numbers that stopped being
 * true when the monthly prices moved, on the one line Google shows for the page.
 * Each plan is quoted "from" its lowest per-month price (the longest period).
 */
function metaDescription(cards, billing, lang) {
  const quote = cards
    .filter((c) => !c.isFree)
    .map((c) => {
      const views = Object.values(c.periods || {});
      if (!views.length) return null;
      const low = Math.min(...views.map((v) => v.perMonth));
      return lang === "bn" ? `${c.n} ৳${NUM.format(Math.round(low))}/মাস থেকে` : `${c.n} from ৳${NUM.format(Math.round(low))}/mo`;
    })
    .filter(Boolean)
    .join(", ");
  if (!quote) return null;
  if (lang === "bn") {
    return `${quote}। সাথে সারাজীবন ফ্রি প্ল্যান। প্রতিটি প্ল্যানেই Nova আছে। লম্বা মেয়াদে বেশি সাশ্রয়, কোনো লুকানো ফি নেই।`;
  }
  return `${quote}. Free forever plan too. Every plan includes Nova. Longer terms save more; no hidden fees, courier rates passed through.`;
}

export async function getPricingCopy(lang = "en") {
  const base = STATIC[lang] || STATIC.en;

  // The API down: the same page from the committed §25 plans (lib/compare.js),
  // marked `live: false`. The table never disappears.
  const fetched = await fetchCatalogue(lang);
  const payload = fetched || {
    plans: FALLBACK_PLANS.filter((p) => p.code !== "launch_free"),
    free: FALLBACK_PLANS.find((p) => p.code === "launch_free"),
    packs: [],
  };
  const livePlans = payload.plans;

  const cards = livePlans.map((p, i) => toCard(p, i, livePlans.length, lang));
  const billing = periodTabs(livePlans, cards, lang);
  const topUp = topUpLabel(payload.packs, lang);

  // The payroll comparison prints a specific plan's price ("Nova — Acting CEO,
  // ৳3,990/month, Business plan"). Left as committed copy it would keep quoting
  // an old number after a price change, on the one section of the page whose
  // entire argument is that number.
  //
  // It quotes the plan's per-month price on the period the page opens on (the
  // longest one) — the price Dakio is actually selling. Monthly is priced high
  // on purpose to push longer terms, so quoting it here would argue against Nova.
  const topCard = cards[cards.length - 1];
  const topView = topCard?.periods?.[billing.defaultKey];
  const anchorPer = topView && topView.months > 1
    ? (lang === "bn"
        ? `/মাস (${(PERIODS.find((pd) => pd.key === billing.defaultKey) || {}).bn} বিলে), ${topCard.n} প্ল্যান`
        : `/month billed ${billing.defaultKey === "YEARLY" ? "yearly" : `every ${topView.months} months`}, ${topCard.n} plan`)
    : (lang === "bn" ? `/মাস, ${topCard?.n} প্ল্যান` : `/month, ${topCard?.n} plan`);
  const anchor = topCard && topCard.prMo !== "—"
    ? {
        ...base.anchor,
        nova: {
          ...base.anchor.nova,
          price: topView ? tk(topView.perMonth) : topCard.prMo,
          per: anchorPer,
        },
      }
    : base.anchor;

  const usd = usdSet(livePlans, payload, lang, (p, i, n) => toCard(p, i, n, lang, "USD"));
  // The comparison table: Free (when the catalogue has it) + the paid plans.
  const compareTable = buildCompare([...(payload.free ? [payload.free] : []), ...livePlans], base.compare, lang, { usd: Boolean(usd) });

  // "Dakio Growth: ৳2,980 a month": Growth's per-month price on the period the
  // page opens on, so the Shopify strip quotes what the table sells.
  const growthCard = cards.find((c) => tierOf(livePlans.find((p) => p.code === c.code)) === "growth");
  const growthView = growthCard?.periods?.[billing.defaultKey];

  return {
    ...base,
    plans: cards,
    billing,
    compareTable,
    meta: { ...base.meta, description: metaDescription(cards, billing, lang) || base.meta.description },
    anchor,
    plansNote: base.plansNote,
    switchStrip: { ...base.switchStrip, price: growthView ? tk(growthView.perMonth) : base.switchStrip.price },
    meter: topUp
      ? { ...base.meter, draft: { ...base.meter.draft, topUp } }
      : base.meter,
    usd,
    live: Boolean(fetched),
  };
}

/**
 * The same cards and tabs in US dollars, rendered beside the taka ones and shown
 * to visitors outside Bangladesh (lib/region.js). English pages only.
 */
function usdSet(livePlans, payload, lang, cardOf) {
  if (lang !== "en") return null;
  const plans = usdPlans(livePlans);
  if (!plans) return null;
  const cards = plans.map((p, i) => cardOf(p, i, plans.length));
  return { plans: cards, billing: periodTabs(plans, cards, lang, "USD"), topUp: topUpLabel(payload.packs, lang, "USD") };
}

/**
 * The home page's three-card pricing strip, from the same live catalogue.
 *
 * WHY THIS EXISTS. The home page carried its cards as hand-typed copy in
 * `content/copy/home.<lang>.js` — including a "Starter / Free / forever" card
 * for a tier that has been withdrawn from sale. So the front page of the site
 * was advertising a free plan nobody can sign up for, next to two prices that
 * would silently go stale the next time the founder changed one in the admin app.
 * The pricing page was fixed and this page was not, which is the worse of the two
 * to leave wrong: it is the page most visitors see first.
 *
 * The card shape is exactly what the existing markup already renders, so the
 * layout is untouched — only where the numbers come from changes.
 */
function toHomeCard(plan, i, total, popularIdx, lang, cur = "BDT") {
  const P = phrases(lang, cur);
  const tk = money(cur);
  const prices = pricesIn(plan, cur);
  const monthly = prices.MONTHLY?.amount ?? null;
  const yearly = prices.YEARLY?.amount ?? null;
  const isFree = (monthly ?? 0) === 0 && !yearly;
  return {
    n: plan.name,
    code: plan.code,
    audience: plan.audience || "",
    pr: isFree ? P.free : monthly != null ? tk(monthly) : yearly != null ? tk(yearly) : "—",
    sub: isFree ? P.forever : monthly != null ? P.perMonth : P.billedYearly(yearly),
    // The annual saving is the pricing page's second number; the home card
    // shows it as one quiet line so the two pages quote the same deal.
    yr: !isFree && monthly != null && yearly != null
      ? P.annualEq(yearly / 12, monthly > 0 ? Math.round((1 - yearly / (monthly * 12)) * 100) : 0)
      : null,
    // The same bullets the pricing page prints, cut to the first four — not
    // the API's separate one-line description, which had drifted into a
    // different pitch from the page it links to.
    feats: (plan.bullets || []).slice(0, 4),
    level: novaLevel(plan, lang),
    trialDays: plan.trialDays || 0,
    // Free is offered by the one small line under the cards (see `freeOffer`).
    cta: P.choose(plan.name),
    /** Same visual grammar as the pricing page: the last card is the dark full seat, the badge marks the popular one. */
    dark: i === total - 1 && total > 1,
    pop: i === popularIdx,
    /** Per-period numbers for the same tab row the pricing page has (periodTabs fills in the strings). */
    perMonth: P.perMonth,
    noteMo: isFree ? P.noCard : P.billedMonthly,
    periods: Object.fromEntries(PERIODS.map((pd) => [pd.key, periodView(plan, pd, cur)]).filter(([, v]) => v)),
  };
}

/**
 * The dollar set of cards, for visitors outside Bangladesh (English pages only —
 * the Bangla site is for Bangladesh and always prices in taka). Null until every
 * plan on the taka page has a dollar price: half a dollar page would send some
 * visitors to a plan they cannot buy in USD.
 */
function usdPlans(plans) {
  const onSaleUsd = (p) => Object.values(pricesIn(p, "USD")).some((v) => v?.amount > 0);
  return plans.length && plans.every(onSaleUsd) ? plans : null;
}

export async function getHomePricing(lang = "en") {
  const base = (STATIC_HOME[lang] || STATIC_HOME.en).pricing;
  // The lede and the note under the cards are the pricing page's own words, so
  // the home strip is a summary of that page rather than a second pitch.
  const pricingCopy = STATIC[lang] || STATIC.en;
  const shared = { sub: pricingCopy.hero.sub, foot: pricingCopy.plansNote };

  // API down: the committed §25 plans, so the table is always there.
  const fetched = await fetchCatalogue(lang);
  const payload = fetched || {
    plans: FALLBACK_PLANS.filter((p) => p.code !== "launch_free"),
    free: FALLBACK_PLANS.find((p) => p.code === "launch_free"),
  };

  const plans = payload.plans;
  // The recommended plan is Business, autopilot (§25.1), the same column the
  // pricing table highlights; the founder's `badge` only decides when there is
  // no Business plan on sale.
  const business = plans.findIndex((p) => tierOf(p) === "business");
  const badged = plans.findIndex((p) => p.badge === "popular");
  const popularIdx = business >= 0 ? business : badged >= 0 ? badged : Math.floor((plans.length - 1) / 2);

  const cards = plans.map((p, i) => toHomeCard(p, i, plans.length, popularIdx, lang));
  // The same period tabs as /pricing, opening on the same (longest) period —
  // the strip used to quote only the monthly price, the one Dakio prices high
  // on purpose to push longer terms.
  const billing = periodTabs(plans, cards, lang);
  const usd = usdSet(plans, payload, lang, (p, i, n) => toHomeCard(p, i, n, popularIdx, lang, "USD"));
  return {
    ...base,
    ...shared,
    plans: cards,
    billing,
    foot: shared.foot,
    free: freeOffer(payload.free, lang),
    usd,
    // The same comparison table as /pricing, shown compact (CompareTable `compact`).
    compareTable: buildCompare([...(payload.free ? [payload.free] : []), ...plans], pricingCopy.compare, lang, { usd: Boolean(usd) }),
    compare: pricingCopy.compare,
    demo: pricingCopy.demo,
    live: Boolean(fetched),
  };
}

/**
 * schema.org Offer list for the SoftwareApplication block.
 *
 * Left as committed copy this emitted `{ name: "Starter", price: "0" }` to
 * Google — a rich-result promise of a free tier that no longer exists, and the
 * kind of claim a search engine keeps showing long after the page changed.
 */
export async function getJsonLdOffers(lang = "en") {
  const payload = await fetchCatalogue(lang);
  if (!payload) return null;

  // One offer per plan per currency: taka for Bangladesh, dollars (when on sale)
  // for everywhere else — Google is told both, as the page shows both.
  const offer = (p, cur) => {
    const prices = pricesIn(p, cur);
    const monthly = prices.MONTHLY?.amount ?? null;
    const yearly = prices.YEARLY?.amount ?? null;
    const amount = monthly ?? (yearly != null ? yearly / 12 : null);
    if (amount == null) return null;
    return {
      name: p.name,
      price: cur === "USD" ? String(Math.round(amount * 100) / 100) : String(Math.round(amount)),
      priceCurrency: cur,
      description: p.description || (p.bullets || []).join(" · "),
    };
  };
  return payload.plans
    .flatMap((p) => [offer(p, "BDT"), offer(p, "USD")])
    .filter(Boolean);
}

/**
 * Dakio Calls by plan (DAKIO_CALLS_PREMIUM_PLAN.md cut 6), from the live
 * catalogue. Null until a plan on sale includes `calls`: the /calls page, the
 * home band and the pricing rows stay hidden until the owner switches calls on
 * for the plans (setup-growth-plans.mjs), so the site never sells what a store
 * cannot buy yet. Minutes = the plan's call minutes plus its voice minutes,
 * which calls spend too.
 */
export async function getCallsOffer(lang = "en") {
  const payload = await fetchCatalogue(lang);
  if (!payload) return null;
  const all = [...(payload.free ? [payload.free] : []), ...payload.plans];
  const f = (p) => p.table?.features || {};
  if (!all.some((p) => f(p).calls)) return null;
  const by = (tier) => all.find((p) => tierOf(p) === tier) || null;
  const view = (p) => p && {
    name: p.name,
    calls: Boolean(f(p).calls),
    coaching: Boolean(f(p).callCoaching),
    minutes: f(p).calls ? (Number(p.table?.monthly?.callMinutes) || 0) + (Number(p.table?.monthly?.voiceMinutes) || 0) : 0,
  };
  return { free: view(by("free")), growth: view(by("growth")), business: view(by("business")) };
}
