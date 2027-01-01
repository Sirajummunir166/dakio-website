"use client";

// The ad draft an owner answers yes or no to. A sample: nothing is sent.

import { useState } from "react";
import { fill, taka } from "../../lib/harmony";
import { Ads, Face } from "./core";

export default function AdDraft({ lang, copy: x, soon }) {
  const [said, setSaid] = useState("");
  const v = { day: taka(lang, 500), max: taka(lang, 1500) };
  return (
    <div className="draft">
      <div className="draft-h"><b>{x.draft}</b><Ads off={<span className="soon">{soon}</span>} /></div>
      <div className="r">
        <img src="/harmony/p_nagra.webp" alt={x.alt} width={150} height={188} loading="lazy" />
        <dl>{x.rows.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{fill(d, v)}</dd></div>)}</dl>
      </div>
      <div aria-live="polite">
        {said ? (
          <div className={`done${said === "no" ? " off" : ""}`}><Face who="ads" mood={said === "yes" ? "ok" : "zz"} /><span>{said === "yes" ? x.saidYes : x.saidNo} <button type="button" className="lnk" onClick={() => setSaid("")}>{x.again}</button></span></div>
        ) : (
          <div className="two"><button type="button" className="btn b-d" onClick={() => setSaid("yes")}>{x.yes}</button><button type="button" className="btn b-o" onClick={() => setSaid("no")}>{x.no}</button></div>
        )}
      </div>
    </div>
  );
}
