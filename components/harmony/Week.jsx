"use client";

// A sample shop's week, day by day, with the order bags filling up.

import { useState } from "react";
import { fill, taka } from "../../lib/harmony";
import { Bags, Face, useAds } from "./core";

export default function Week({ lang, copy }) {
  const ads = useAds();
  const [day, setDay] = useState(0);
  const x = copy.harmony.week;
  const days = x.days.map(d => (Array.isArray(d) ? d : ads ? d.ads : d.soon));
  const [, , n, did] = days[day];
  const v = { day: taka(lang, 500), fee: taka(lang, 498) };
  return (
    <>
      <div className="days">
        {days.map(([name, who], i) => <button type="button" key={name} aria-pressed={i === day} onClick={() => setDay(i)}><Face who={who} mood={i <= day ? "ok" : ""} />{name}</button>)}
      </div>
      <div className="day" aria-live="polite">
        <div key={day}><ul>{did.map(([who, t]) => <li key={t}><Face who={who} mood="ok" /><span><b>{copy.names[who]}</b> {fill(t, v)}</span></li>)}</ul></div>
        <div className="cnt"><Bags n={n} of={8} fresh /><span>{fill(x.count, { n })}</span></div>
      </div>
    </>
  );
}
