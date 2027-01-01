// Home: Dakio brings the orders, Nova and its team are how (Dakio Harmony).
// Copy in content/copy/harmony.<lang>.js, styles in app/harmony.css. The older
// home sections (components/home) still serve /shops and /services.

import Link from "next/link";
import Page, { End, Faq, Head } from "../../components/harmony/Page";
import { Ads, Face, Tick } from "../../components/harmony/core";
import Film from "../../components/harmony/Film";
import Calculator from "../../components/harmony/Calculator";
import AdDraft from "../../components/harmony/AdDraft";
import { PackageCards } from "../../components/harmony/Packages";
import { TEAM } from "../../lib/harmony";
import { getPackages, getPackageOffers, harmonyCopy } from "../../lib/harmonyPackages";
import { FREE_URL } from "../../lib/urls";
import { href, languageAlternates } from "../../lib/i18n";

// Business and the credit packs are priced live, so the page revalidates.
export const revalidate = 300;

const WORKS_WITH = ["Facebook", "Instagram", "WhatsApp", "Pathao", "Steadfast", "RedX", "bKash"];

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { title, description } = harmonyCopy(lang).home.meta;
  return { title, description, alternates: { canonical: href(lang, "/"), languages: languageAlternates("/") } };
}

export default async function Home({ params }) {
  const { lang } = await params;
  const c = harmonyCopy(lang), x = c.home;
  const L = p => href(lang, p);
  const [pack, offers] = await Promise.all([getPackages(lang), getPackageOffers(lang)]);

  return (
    <Page lang={lang} route="/" active="home" offers={offers}>
      <section className="hero dark"><div className="w">
        <div className="htop">
          <div><div className="bdg"><i />{c.badge}</div><h1>{x.h1[0]}<br /><span className="lime">{x.h1[1]}</span></h1></div>
          <div className="act">
            <p className="lead"><Ads on={x.lead.ads} off={x.lead.soon} /> {x.lead.fee}</p>
            <div className="cta"><a className="btn b-l" href={FREE_URL}>{c.start}</a><Link className="btn b-g" href={L("/harmony")}>{x.second}</Link></div>
            <p className="under">{x.under}</p>
          </div>
        </div>
        <Film lang={lang} copy={c.film} names={c.names} product={c.products.nagra} />
      </div></section>
      <div className="w with"><b>{x.worksWith}</b>{WORKS_WITH.map(n => <span key={n}>{n}</span>)}</div>

      <section className="sec"><div className="w">
        <Head h2={x.calc.h2} lead={x.calc.lead}><Ads off={<p><span className="soon">{`${c.names.ads}: ${c.soon}`}</span></p>} /></Head>
        <Calculator lang={lang} copy={x.calc} />
      </div></section>

      <section className="sec"><div className="w">
        <Head h2={x.team.h2} lead={x.team.lead} />
        <div className="wall">
          {TEAM.map(k => <Link key={k} className={`tl h-${k}`} href={`${L("/harmony")}#${k}`}><Face who={k} /><b>{c.names[k]}</b><span className="r">{c.roles[k]}</span>{k === "ads" ? <Ads off={<span className="soon">{c.soonShort}</span>} /> : null}</Link>)}
          <Link className="tl go" href={L("/harmony")}><span>{x.team.all}</span></Link>
        </div>
      </div></section>

      <section className="sec"><div className="w"><div className="yesb dark">
        <div>
          <h2>{x.trust.h2[0]}<br />{x.trust.h2[1]}</h2>
          <ul className="pr">{x.trust.items.map(([t, d]) => <li key={t}><Tick /><div><b>{t}</b><span>{d}</span></div></li>)}</ul>
        </div>
        <AdDraft lang={lang} copy={x.trust} soon={c.soon} />
      </div></div></section>

      <section className="sec"><div className="w">
        <Head h2={x.kit.h2} />
        <ul className="kit">{x.kit.items.map(([t, d, to]) => <li key={t}><Link href={L(to)}><h3>{t}</h3><p>{d}</p></Link></li>)}</ul>
      </div></section>

      <section className="sec" id="plans"><div className="w">
        <Head h2={x.plans.h2} lead={x.plans.lead} />
        <PackageCards lang={lang} copy={c} pack={pack} />
        <p className="more"><Link className="lnk" href={L("/pricing")}>{x.plans.link}</Link></p>
      </div></section>

      <Faq x={x.faq} />
      <End x={x.end} start={c.start} />
    </Page>
  );
}
