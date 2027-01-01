// The packages on /shops, in place of the old plan table. /services keeps the
// old table until the owner decides how the 5% works for bookings.

import Link from "next/link";
import "../../app/harmony.css";
import { getPackages, harmonyCopy } from "../../lib/harmonyPackages";
import { href } from "../../lib/i18n";
import { HarmonyRoot } from "./core";
import { PackageCards } from "./Packages";
import { Head } from "./Page";

export default async function PackagesBand({ lang }) {
  const c = harmonyCopy(lang), x = c.home.plans;
  const pack = await getPackages(lang);
  return (
    <HarmonyRoot lang={lang}>
      <section className="sec" id="plans"><div className="w"><Head h2={x.h2} lead={x.lead} /><PackageCards lang={lang} copy={c} pack={pack} /><p className="more"><Link className="lnk" href={href(lang, "/pricing")}>{x.link}</Link></p></div></section>
    </HarmonyRoot>
  );
}
