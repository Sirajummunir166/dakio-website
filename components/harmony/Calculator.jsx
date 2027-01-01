"use client";

// What the owner keeps from ten orders, with their own prices. Two of the ten
// come back; Dakio's 5% is counted on the eight that arrive.

import { useState } from "react";
import { FEE, RETURN_COST, fill, taka } from "../../lib/harmony";
import { Face, Range } from "./core";

const COL = ["#8D9180", "#7FB2F0", "#F3C667", "#E9E6D9", "#C6F035"];

export default function Calculator({ lang, copy: x }) {
  const [price, setPrice] = useState(1850);
  const [cost, setCost] = useState(1100);
  const [ad, setAd] = useState(220);
  const tk = n => taka(lang, n);

  const spent = [8 * cost, 10 * ad, 2 * RETURN_COST, 8 * price * FEE];
  const left = 8 * price - spent.reduce((s, n) => s + n, 0);
  const good = left > 0;

  return (
    <div className="calc">
      <div className="panel">
        <Range id="c-price" label={x.price} value={price} show={tk(price)} min={300} max={5000} step={50} onChange={setPrice} />
        <Range id="c-cost" label={x.cost} value={cost} show={tk(cost)} min={100} max={4000} step={50} onChange={setCost} />
        <Range id="c-ad" label={x.ad} value={ad} show={tk(ad)} min={0} max={600} step={10} onChange={setAd} />
        <p className="nb">{fill(x.note, { ret: tk(RETURN_COST) })}</p>
      </div>
      <div className="res dark" aria-live="polite">
        <div className="top"><Face who={good ? "finance" : "ads"} mood={good ? "ok" : "zz"} /><div><p>{good ? x.good : x.bad}</p><div className={`big num${good ? " lime" : ""}`}>{tk(Math.abs(left))}</div></div></div>
        {good
          ? <div className="stk" aria-hidden="true">{[...spent, left].map((n, i) => <i key={i} style={{ flex: `${n} 0 0`, background: COL[i] }} />)}</div>
          : <p className="stop">{x.badLine}</p>}
        <ul className="lg num">
          <li><i style={{ background: "#fff" }} /><span>{x.income}</span><b>{tk(8 * price)}</b></li>
          {spent.map((n, i) => <li key={i}><i style={{ background: COL[i] }} /><span>{x.parts[i]}</span><b>{tk(n)}</b></li>)}
          <li><i style={{ background: good ? COL[4] : "#E07A6C" }} /><span>{good ? x.left : x.loss}</span><b>{tk(Math.abs(left))}</b></li>
        </ul>
      </div>
    </div>
  );
}
