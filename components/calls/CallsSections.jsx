// Dakio Calls on dakio.io (DAKIO_CALLS_PREMIUM_PLAN.md cut 6): the plan strip
// on /calls and the band on the home page. Server components; copy in
// content/copy/calls.<lang>.js, styles in app/calls.css (cl-*). The numbers
// come from the live catalogue (lib/plans.js getCallsOffer), never typed here.

import Link from "next/link";

const CHECK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
const ARROW = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

/** Free, Growth, Business: what each can do with calls, and the minutes each includes. */
export function CallsPlans({ x, offer, L }) {
  const cols = [
    ["free", offer.free, x.free],
    ["growth", offer.growth, x.growth],
    ["business", offer.business, x.business],
  ].filter(([, p]) => p);
  return (
    <section className="hm-wrap hm-sec" data-reveal>
      <div className="hm-head">
        <div className="hm-kicker">{x.kicker}</div>
        <h2 className="hm-h2">{x.h2}</h2>
      </div>
      <ol className="cl-plans" style={{ "--n": cols.length }}>
        {cols.map(([k, p, lines], i) => (
          <li key={k} className={`cl-plan cl-plan-${k}`}>
            <span className="cl-plan-step" aria-hidden="true">{i + 1}</span>
            <h3 className="cl-plan-name">{p.name}</h3>
            <ul>
              {lines.map(l => <li key={l}>{CHECK}{l}</li>)}
            </ul>
            {p.minutes > 0 ? <p className="cl-plan-min">{x.minutes(p.minutes)}</p> : null}
          </li>
        ))}
      </ol>
      <p className="cl-plans-foot">{x.topUp} <Link href={L("/pricing")} className="hm-link">{x.link} {ARROW}</Link></p>
    </section>
  );
}

/** The home page band: one line of words and the real Calls strip from the app's home screen. */
export function CallsBand({ x, L }) {
  return (
    <section className="hm-wrap hm-sec" data-reveal>
      <div className="cl-band">
        <div className="cl-band-text">
          <div className="hm-kicker hm-kicker-lime">{x.kicker}</div>
          <h2 className="cl-band-h">{x.h2}</h2>
          <ul className="cl-band-points">
            {x.points.map(p => <li key={p}>{CHECK}{p}</li>)}
          </ul>
          <Link href={L("/calls")} className="cl-band-link">{x.link} {ARROW}</Link>
        </div>
        <figure className="cl-band-shot">
          <img src="/app/calls-home.webp" alt={x.alt} width={1600} height={377} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
