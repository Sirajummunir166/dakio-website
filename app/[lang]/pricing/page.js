// Pricing: two packages. Start has no monthly fee and takes 5% of an order the
// team brought, once it is delivered; Business has a monthly price and no
// commission. Copy in content/copy/harmony.<lang>.js, prices live from the API
// (lib/harmonyPackages.js), so a price changed in the admin app needs no deploy.

import Page, { End, Faq, Head } from "../../../components/harmony/Page";
import { Ads } from "../../../components/harmony/core";
import { PricingPackages } from "../../../components/harmony/Packages";
import { FEE, count, fill, taka } from "../../../lib/harmony";
import { getPackages, harmonyCopy } from "../../../lib/harmonyPackages";
import { href, languageAlternates } from "../../../lib/i18n";

const ROUTE = "/pricing";
export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { title, description } = harmonyCopy(lang).pricing.meta;
  const pack = await getPackages(lang);
  return { title, description: fill(description, { biz: taka(lang, pack.perMonth) }), alternates: { canonical: href(lang, ROUTE), languages: languageAlternates(ROUTE) } };
}

export default async function PricingPage({ params }) {
  const { lang } = await params;
  const c = harmonyCopy(lang), x = c.pricing;
  const pack = await getPackages(lang);
  return (
    <Page lang={lang} route={ROUTE} active="pricing" faq={x.faq.items}>
      <PricingPackages lang={lang} copy={c} pack={pack} />

      <section className="sec" id="fee"><div className="w"><Head h2={x.fee.h2} /><ul className="tb">{x.fee.rows.map(r => (
        <li key={r.ads}><div><h3><Ads on={r.ads} off={r.soon || r.ads} /></h3><p>{fill(r.s, { of: taka(lang, r.of) })}</p></div><span className={`v num${r.of ? "" : " z"}`}>{taka(lang, r.of * FEE)}</span></li>
      ))}</ul></div></section>

      <section className="sec"><div className="w"><Head h2={x.money.h2} /><ul className="pay">{x.money.items.map(m => (
        <li key={m.t}>
          <h3>{m.t} {m.ads ? <Ads off={<span className="soon">{c.soon}</span>} /> : null}</h3><span className="ar">{m.to}</span>
          {m.packs
            ? <p className="num">{pack.packs.map(p => <span key={p.qty} className="pk">{fill(m.packs, { qty: count(lang, p.qty), price: taka(lang, p.price) })}</span>)}</p>
            : <p>{m.p}</p>}
        </li>
      ))}</ul></div></section>

      <Faq x={x.faq} />
      <End x={x.end} start={c.start} />
    </Page>
  );
}
