// Dakio Harmony: the nine Agents, a week of their work, and where the owner's
// yes is needed. Copy in content/copy/harmony.<lang>.js.

import Link from "next/link";
import Page, { End, Head } from "../../../components/harmony/Page";
import { Ads, Face, Tick } from "../../../components/harmony/core";
import Agents from "../../../components/harmony/Agents";
import Week from "../../../components/harmony/Week";
import { FEE, fill, taka } from "../../../lib/harmony";
import { harmonyCopy } from "../../../lib/harmonyPackages";
import { href, languageAlternates } from "../../../lib/i18n";

const ROUTE = "/harmony";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { title, description } = harmonyCopy(lang).harmony.meta;
  return { title, description, alternates: { canonical: href(lang, ROUTE), languages: languageAlternates(ROUTE) } };
}

export default async function HarmonyPage({ params }) {
  const { lang } = await params;
  const c = harmonyCopy(lang), x = c.harmony;
  return (
    <Page lang={lang} route={ROUTE} active="harmony">
      <section className="hero fit team dark"><div className="w">
        <div className="htop"><div><div className="bdg"><i />{x.badge}</div><h1>{x.h1[0]}<br /><span className="lime">{x.h1[1]}</span></h1></div><div className="act"><p className="lead">{x.lead}</p></div></div>
        <Agents lang={lang} copy={c} />
      </div></section>

      <section className="sec"><div className="w"><Head h2={x.week.h2} lead={x.week.lead} /><Week lang={lang} copy={c} /></div></section>

      <section className="sec"><div className="w"><Head h2={x.rules.h2} /><div className="rule">
        <div className="panel"><h3><Face who="nova" />{x.rules.own.t}</h3><ul>{x.rules.own.items.map(t => <li key={t}>{t}</li>)}</ul></div>
        <div className="panel y"><h3><Tick />{x.rules.yes.t}</h3><ul>{x.rules.yes.items.map(t => <li key={t}>{t}</li>)}</ul></div>
      </div></div></section>

      <section className="sec"><div className="w prf">
        <div className="prf-l"><h2>{x.proof.h2}</h2><p className="lead">{x.proof.lead}</p><p><Link className="lnk" href={`${href(lang, "/pricing")}#fee`}>{x.proof.link}</Link></p></div>
        <div className="slips">{x.proof.rows.map(r => (
          <div key={r.t} className="slip">
            <div><span>{r.t}</span><b>{taka(lang, r.v)}</b></div>
            <div><span><Ads on={r.ads} off={r.soon || r.ads} /></span><b className={r.paid ? "" : "z"}>{fill(x.proof.fee, { x: taka(lang, r.paid ? r.v * FEE : 0) })}</b></div>
          </div>
        ))}</div>
      </div></section>

      <End x={x.end} start={c.start} />
    </Page>
  );
}
