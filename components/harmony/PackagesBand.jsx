// The two packages on /shops and /services. `services` swaps in the words for a
// business that takes bookings (copy `services` in content/copy/harmony.<lang>.js).

import Link from "next/link";
import "../../app/harmony.css";
import { getPackages, harmonyCopy } from "../../lib/harmonyPackages";
import { href } from "../../lib/i18n";
import { HarmonyRoot } from "./core";
import { PackageCards } from "./Packages";
import { Head } from "./Page";

export default async function PackagesBand({ lang, services = false }) {
  const base = harmonyCopy(lang), s = base.services;
  const c = services
    ? { ...base, start: s.start, pricing: { ...base.pricing, startPlan: { ...base.pricing.startPlan, ...s.startPlan }, business: { ...base.pricing.business, ...s.business } } }
    : base;
  const x = services ? s.plans : base.home.plans;
  const pack = await getPackages(lang);
  return (
    <HarmonyRoot lang={lang}>
      <section className="sec" id="plans"><div className="w"><Head h2={x.h2} lead={x.lead} /><PackageCards lang={lang} copy={c} pack={pack} /><p className="more"><Link className="lnk" href={href(lang, "/pricing")}>{x.link}</Link></p></div></section>
    </HarmonyRoot>
  );
}
