"use client";

// The film on the home page: one pair of nagra goes from "I want to sell
// these" to the customer's door, handed from Agent to Agent. It plays by
// itself while it is on screen, stops for good once someone presses a step,
// and stands still for people who asked for less motion.

import { useEffect, useRef, useState } from "react";
import { fill, taka } from "../../lib/harmony";
import { Bags, Face, Icon, isAgent, useAds } from "./core";

const X = i => 7 + i * 17.2;
const PRICE = 1850, DAY = 500, TEST = 1500;

function Side({ who, name, say, sm, children }) {
  return (
    <>
      <div className="sl"><div className="who"><Face who={who} />{name}</div><p className="say">{say}</p><p className="sm">{sm}</p></div>
      <div className="sr">{children}</div>
    </>
  );
}

function Ask({ x, tk, onYes }) {
  const v = { day: tk(DAY), max: tk(TEST) };
  return (
    <div className="yes">
      <div className="r"><img src="/harmony/p_nagra.webp" alt="" width={72} height={90} /><div><b>{x.t}</b><p>{fill(x.d[0], v)}<br />{fill(x.d[1], v)}</p></div></div>
      <button type="button" className="btn b-d" onClick={onYes}>{x.yes}</button>
    </div>
  );
}

function Scene({ i, x, names, product, tk, ads, onYes }) {
  if (i === 0) return (
    <Side who="nova" name={names.nova} say={x.want.say} sm={x.want.sm}>
      <div className="chat">
        <div className="pc"><img src="/harmony/nagra.webp" alt={product} width={52} height={52} /><div><b>{product}</b><span>{fill(x.want.stock, { price: tk(PRICE) })}</span></div></div>
        <p className="bub b-me">{x.want.me}</p><p className="bub b-nv">{x.want.nova}</p>
      </div>
    </Side>
  );
  if (i === 1) return (
    <Side who="finance" name={names.finance} say={x.profit.say} sm={x.profit.sm}>
      <div className="slip">
        {[14800, 8800, 2440, 740].map((n, k) => <div key={k}><span>{x.profit.rows[k]}</span><b>{tk(n)}</b></div>)}
        <div className="t"><span>{x.profit.left}</span><b>{tk(2820)}</b></div>
      </div>
    </Side>
  );
  if (i === 2) return (
    <Side who="social" name={names.social} say={x.post.say} sm={x.post.sm}>
      <div className="post"><img src="/harmony/p_nagra.webp" alt={x.post.alt} width={200} height={250} /></div>
    </Side>
  );
  if (i === 3) {
    const a = ads ? x.ad : x.page, who = ads ? "ads" : "social";
    return <Side who={who} name={names[who]} say={a.say} sm={a.sm}><Ask x={a} tk={tk} onYes={onYes} /></Side>;
  }
  if (i === 4) return (
    <Side who="nova" name={names.nova} say={x.chat.say} sm={x.chat.sm}>
      <div className="chat">{x.chat.lines.map((l, k) => <p key={k} className={`bub ${k % 2 ? "b-me" : "b-nv"}`}>{fill(l, { price: tk(PRICE) })}</p>)}</div>
    </Side>
  );
  return (
    <Side who="nova" name={names.nova} say={x.fee.say} sm={x.fee.sm}>
      <div className="slip">
        <div><span>{x.fee.item}</span><span className="pill">{x.fee.done}</span></div>
        <div><span>{x.fee.paid}</span><b>{tk(PRICE)}</b></div>
        <div><span>{x.fee.from}</span><b>{ads ? x.fee.ads : x.fee.soon}</b></div>
        <div className="t"><span>{x.fee.fee}</span><b>{tk(PRICE * 0.05)}</b></div>
      </div>
    </Side>
  );
}

export default function Film({ lang, copy: x, names, product }) {
  const ads = useAds();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState(true);
  const root = useRef(null);
  const tk = n => taka(lang, n);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion:reduce)").matches);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !seen) return undefined;
    const t = setTimeout(() => setStep(s => (s + 1) % 6), step === 0 || step === 4 ? 5200 : 4400);
    return () => clearTimeout(t);
  }, [playing, seen, step]);

  const go = i => { setPlaying(false); setStep(i); };
  const nodes = [["nova", names.nova], ["finance", names.finance], ["social", names.social], ads ? ["ads", names.ads] : ["tick", x.nodes.tick], ["chat", x.nodes.chat], ["box", x.nodes.box]];

  return (
    <div className="film" ref={root}>
      <div className="fbar">
        <p>{x.label}</p>
        <Bags n={step === 5 ? 3 : 2} of={5} fresh={step === 5} />
        <button type="button" className="pz" aria-label={playing ? x.pause : x.play} onClick={() => setPlaying(p => !p)}><Icon name={playing ? "pause" : "play"} size={18} /></button>
      </div>
      <div className="rel">
        <svg className="wire" viewBox="0 0 100 84" preserveAspectRatio="none" aria-hidden="true">
          {nodes.slice(1).map((n, i) => <path key={n[0]} className={i < step - 1 ? "on" : i === step - 1 ? "go" : ""} d={`M${X(i)} 40 Q ${(X(i) + X(i + 1)) / 2} ${i % 2 ? 66 : 14} ${X(i + 1)} 40`} />)}
        </svg>
        {nodes.map(([k, n], i) => (
          <button type="button" key={k} className={`nd${i === step ? " cur" : i < step ? " ok" : ""}`} style={{ left: `${X(i)}%` }} onClick={() => go(i)}>
            {isAgent(k) ? <Face who={k} mood={i < step ? "ok" : ""} /> : <span className="f"><span className="ic"><Icon name={k} size={30} /></span></span>}
            <span>{n}</span>
          </button>
        ))}
        <span className="trav" style={{ "--x": `${X(step)}%` }}><img src="/harmony/nagra.webp" alt="" width={42} height={42} /></span>
      </div>
      <div className="sc" key={`${step}${ads}`}><Scene i={step} x={x} names={names} product={product} tk={tk} ads={ads} onYes={() => go(4)} /></div>
      <div className="dots">
        {nodes.map((n, i) => <button type="button" key={n[0]} className={i === step ? "on" : ""} aria-label={fill(x.step, { n: i + 1 })} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}><i /></button>)}
      </div>
    </div>
  );
}
