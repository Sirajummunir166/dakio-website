// Dakio Harmony on the site: the package facts and the small helpers shared by
// the home page, /harmony and /pricing. Safe in client components; the live
// price fetch is in lib/harmonyPackages.js.

/**
 * The site sells the Ads Agent as live (owner, 2027-01-01). If ads ever have to
 * pause, build with NEXT_PUBLIC_ADS_AGENT=off and the pages sell posts and chat,
 * and call ads "coming soon". Outside production,
 * `?ads=1` or `?ads=0` shows the other version in the browser (core.jsx).
 */
export const ADS_LIVE = String(process.env.NEXT_PUBLIC_ADS_AGENT || "").toLowerCase() !== "off";

/** Dakio's fee on a delivered order the team brought, on the product price only. */
export const FEE = 0.05;

/** Free credits for a new store, once (owner, 2027-01-01). */
export const START_CREDITS = 3000;

/** What one returned parcel costs in the calculator. */
export const RETURN_COST = 120;

export const TEAM = ["nova", "sales", "finance", "marketing", "social", "ads", "customer", "stock", "research"];

/** Taka, grouped the way each language reads it: ৳1,39,800 in Bangla, ৳139,800 in English. */
export const taka = (lang, n) => `৳${Math.round(n).toLocaleString(lang === "bn" ? "en-IN" : "en-US")}`;
export const count = (lang, n) => Math.round(n).toLocaleString(lang === "bn" ? "en-IN" : "en-US");

/** "{x} left" + { x: 6 } → "6 left". */
export const fill = (s, v = {}) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] ?? m));

// "Nova-র" must not break after the hyphen on a phone.
const join = s => s.replace(/([A-Za-z0-9%"])-(?=[\u0980-\u09ff])/g, "$1-\u2060");
export const joined = v =>
  typeof v === "string" ? join(v)
    : Array.isArray(v) ? v.map(joined)
      : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, joined(x)]))
        : v;
