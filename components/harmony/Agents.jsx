"use client";

// /harmony's picker: press a face, see what that Agent does, what it never
// does and a sample of its work. /harmony#ads opens on the Ads Agent.

import { useEffect, useState } from "react";
import { TEAM, taka } from "../../lib/harmony";
import { Ads, Face, Tick } from "./core";

const pill = (t, tone) => (tone ? <span className={`pill${tone === "g" ? "" : ` ${tone}`}`}>{t}</span> : <b>{t}</b>);

function Work({ who, a, products, tk }) {
  if (who === "social") return <div className="post"><img src="/harmony/p_saree.webp" alt={a.alt} width={200} height={250} /></div>;
  if (a.nova) return <div className="chat"><p className="bub b-me">{a.me}</p>{a.nova.map(l => <p key={l} className="bub b-nv">{l}</p>)}</div>;
  if (who === "ads") return (
    <div className="mini">
      <div className="row"><span><b>{a.t}</b><small>{a.s}</small></span>{pill(a.state, "g")}</div>
      <div className="row"><span>{a.spent}</span><b>{tk(1430)}</b></div>
      <div className="row"><span>{a.orders[0]}</span><b>{a.orders[1]}</b></div>
      <div className="row"><span>{a.each}</span><b>{tk(1430 / 7)}</b></div>
      <div className="row"><span className="pill a">{a.ask}</span></div>
    </div>
  );
  return (
    <div className="mini">
      <b>{a.t}</b>
      {a.rows
        ? a.rows.map(([img, s, r, tone]) => <div key={img} className="row"><img src={`/harmony/${img}.webp`} alt="" width={46} height={46} /><span><b>{products[img]}</b><small>{s}</small></span>{pill(r, tone)}</div>)
        : a.lines.map(([t, r, tone]) => <div key={t} className="row"><span>{t}</span>{r ? pill(r, tone) : null}</div>)}
    </div>
  );
}

export default function Agents({ lang, copy }) {
  const x = copy.harmony;
  const [who, setWho] = useState("nova");
  useEffect(() => {
    const read = () => { const k = window.location.hash.slice(1); if (TEAM.includes(k)) setWho(k); };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const a = x.agents[who];
  return (
    <>
      <div className="pick">
        {TEAM.map(k => <button type="button" key={k} aria-pressed={k === who} onClick={() => setWho(k)}><Face who={k} mood={k === who ? "ok" : ""} />{copy.names[k]}</button>)}
      </div>
      <div className={`ag h-${who}`} aria-live="polite">
        <div className="agl" key={who}>
          <div><p className="ag-n">{copy.names[who]} {who === "ads" ? <Ads off={<span className="soon">{copy.soon}</span>} /> : null}</p><h2>{a.h}</h2></div>
          <ul>{a.does.map(d => <li key={d}><Tick /><span>{d}</span></li>)}</ul>
          <p className="no"><b>{x.never}</b>{a.never}</p>
        </div>
        <div className="agr" key={`${who}r`}><Work who={who} a={a.art} products={copy.products} tk={n => taka(lang, n)} /></div>
      </div>
    </>
  );
}
