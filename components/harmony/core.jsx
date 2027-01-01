"use client";

// The pieces every Harmony section shares: the Agents' faces, the line icons,
// the order bags, and the switch between "ads are open" and "ads are coming".

import { createContext, useContext, useEffect, useState } from "react";
import { ADS_LIVE } from "../../lib/harmony";

/* ---- ads open, or waiting for Meta ---- */

const AdsContext = createContext(ADS_LIVE);
export const useAds = () => useContext(AdsContext);

export function HarmonyRoot({ lang, children }) {
  const [ads, setAds] = useState(ADS_LIVE);
  // Preview only: ?ads=1 or ?ads=0 is remembered for the tab. Never in production.
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_VERCEL_ENV === "production") return;
    const q = new URLSearchParams(window.location.search).get("ads");
    try {
      if (q === "1" || q === "0") sessionStorage.setItem("hx-ads", q);
      const v = q === "1" || q === "0" ? q : sessionStorage.getItem("hx-ads");
      if (v) setAds(v === "1");
    } catch {}
  }, []);
  return <AdsContext.Provider value={ads}><div className={`hx hx-${lang}`}>{children}</div></AdsContext.Provider>;
}

/** One of two texts, by whether ads are open. */
export function Ads({ on = null, off = null }) {
  return useAds() ? on : off;
}

/* ---- faces: the same drawing as the merchant app's Face.jsx ---- */

const GLINT = { dots: [[16, 12, 40, 30]], sparkle: [[13, 9, 44, 40], [60, 60, 22, 20]], tiny: [[18, 14, 36, 34]] };
const LOOK = {
  smile: { cx: [34, 66], top: 44, w: 18, h: 10.5, arc: true, cheeks: true },
  googly: { cx: [33.5, 66.5], top: 33, w: 26, h: 29, white: true },
  dots: { cx: [35, 65], top: 43, w: 13, h: 20 },
  pills: { cx: [40.5, 59.5], top: 35, w: 9.5, h: 28, radius: "999px" },
  sparkle: { cx: [32, 68], top: 38, w: 22, h: 25, cheeks: true },
  tiny: { cx: [29, 71], top: 50, w: 9, h: 10, cheeks: true },
};
const EYES = { nova: "smile", stock: "pills", sales: "dots", finance: "tiny", marketing: "googly", social: "sparkle", ads: "pills", customer: "smile", research: "googly" };

const pct = (l, t, w, h) => ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` });

function Eyes({ look }) {
  const l = LOOK[look];
  return (
    <span className="ey">
      {l.cheeks && [l.cx[0] - 7, l.cx[1] + 7].map(c => <i key={`c${c}`} className="ck" style={{ left: `${c - 8.5}%`, top: `${l.top + l.h + (l.arc ? 5 : 2.5)}%` }} />)}
      {l.cx.map(c => {
        const box = pct(c - l.w / 2, l.top, l.w, l.h);
        if (l.arc) return <i key={c} className="arc" style={box} />;
        if (l.white) return <i key={c} className="scl" style={box}><i className="pup" /></i>;
        return <i key={c} className="dot" style={{ ...box, borderRadius: l.radius ?? "50%" }}>{(GLINT[look] ?? []).map(g => <i key={g[0]} style={pct(...g)} />)}</i>;
      })}
    </span>
  );
}

/** mood: "" its own eyes · "ok" it smiles · "zz" it sleeps. */
export function Face({ who, mood = "" }) {
  return (
    <span className={`f ${mood}`} aria-hidden="true">
      <span className={`orb o-${who}`}>
        {mood === "zz"
          ? <span className="ey"><i className="shut" style={{ left: "25%", top: "47%" }} /><i className="shut" style={{ left: "57%", top: "47%" }} /></span>
          : <Eyes look={mood === "ok" ? "smile" : EYES[who]} />}
      </span>
    </span>
  );
}

export const isAgent = k => k in EYES;

/* ---- line icons ---- */

const PATHS = {
  bag: ["M6 8h12l1 12H5L6 8z", "M9 8a3 3 0 0 1 6 0"],
  chat: ["M4 5h16v11H10l-5 4v-4H4z"],
  box: ["M4 8l8-4 8 4v8l-8 4-8-4z", "M4 8l8 4 8-4M12 12v8"],
  tick: ["M5 12.5l4.5 4.5L19 7.5"],
  pause: ["M9 6v12M15 6v12"],
  play: ["M8 5l11 7-11 7z"],
};

export function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name].map(d => <path key={d} d={d} />)}
    </svg>
  );
}

export const Tick = () => <i className="tk"><Icon name="tick" size={14} /></i>;

export function Bags({ n, of, fresh = false }) {
  return (
    <div className="bags" aria-hidden="true">
      {Array.from({ length: of }, (_, i) => (
        <i key={`${i}${i < n}`} className={`${i < n ? "on" : ""}${fresh && i === n - 1 ? " new" : ""}`}><Icon name="bag" size={15} /></i>
      ))}
    </div>
  );
}

/** A slider with its green fill. */
export function Range({ id, label, value, show, min, max, step, onChange }) {
  return (
    <div className="rng">
      <label htmlFor={id}>{label} <b className="num">{show}</b></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={show}
        style={{ "--p": `${((value - min) / (max - min)) * 100}%` }} onChange={e => onChange(+e.target.value)} />
    </div>
  );
}
