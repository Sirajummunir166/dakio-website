// The frame of the home page, /harmony and /pricing: site menu and footer
// around one .hx block, plus the sections two or more of them share.

import "../../app/harmony.css";
import { Nav, Footer } from "../Chrome";
import PageJsonLd from "../PageJsonLd";
import { FREE_URL } from "../../lib/urls";
import { TEAM } from "../../lib/harmony";
import { Face, HarmonyRoot } from "./core";

export default function Page({ lang, route, active, offers, faq, children }) {
  return (
    <>
      <PageJsonLd route={route} lang={lang} offers={offers} faq={faq} />
      <Nav lang={lang} route={route} active={active} ctaHref={FREE_URL} style={{ position: "sticky", top: 0, zIndex: 60 }} />
      <HarmonyRoot lang={lang}>{children}</HarmonyRoot>
      <Footer lang={lang} />
    </>
  );
}

export const Head = ({ h2, lead, children }) => <div className="head"><h2>{h2}</h2>{children}{lead ? <p className="lead">{lead}</p> : null}</div>;

export function Faq({ x }) {
  return (
    <section className="sec"><div className="w faq">
      <h2>{x.h2}</h2>
      {x.items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
    </div></section>
  );
}

export function End({ x, start }) {
  return (
    <section className="end dark">
      <div className="crew">{TEAM.map(k => <Face key={k} who={k} mood="ok" />)}</div>
      <h2>{x.h2}</h2>{x.lead ? <p className="lead">{x.lead}</p> : null}
      <a className="btn b-l" href={FREE_URL}>{start}</a>
    </section>
  );
}
