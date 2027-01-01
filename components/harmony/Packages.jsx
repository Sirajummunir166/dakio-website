"use client";

// The two packages. `PackageCards` is the pair of cards (home and
// /shops); `PricingPackages` adds the yearly or monthly switch and the "when
// is Business cheaper" slider, which share that choice (/pricing).

import { useState } from "react";
import { FEE, START_CREDITS, count, fill, taka } from "../../lib/harmony";
import { FREE_URL, buyHref } from "../../lib/urls";
import { Face, Range, Tick } from "./core";

export function PackageCards({ lang, copy, pack, year = true }) {
  const s = copy.pricing.startPlan, b = copy.pricing.business;
  const tk = n => taka(lang, n), num = n => count(lang, n);
  const v = { credits: num(START_CREDITS), packQty: num(pack.packs[0].qty), packPrice: tk(pack.packs[0].price) };
  const w = { credits: num(pack.credits), minutes: num(pack.minutes), users: num(pack.users) };
  return (
    <div className="plans">
      <article className="pl">
        <h3 className="nm">{s.name}</h3><div className="pr1">{s.price}</div><p className="sub">{s.sub}</p>
        <ul>{s.items.map(t => <li key={t}><Tick /><span>{fill(t, v)}</span></li>)}</ul>
        <a className="btn b-d" href={FREE_URL}>{copy.start}</a>
      </article>
      <article className="pl dk dark">
        <h3 className="nm lime">{b.name}</h3><div className="pr1 num">{tk(year ? pack.perMonth : pack.monthly)}<small>{b.per}</small></div>
        <p className="sub">{year ? fill(b.subYear, { total: tk(pack.yearly) }) : b.subMonth}</p>
        <ul><li><Tick /><span><b>{b.zero[0]}</b>{b.zero[1]}</span></li>{b.items.map(t => <li key={t}><Tick /><span>{fill(t, w)}</span></li>)}</ul>
        <a className="btn b-l" href={buyHref(pack.code, year ? "YEARLY" : "MONTHLY")}>{b.cta}</a>
      </article>
    </div>
  );
}

function Bar({ name, value, max, win, tk }) {
  return (
    <div className={`bar${win ? " win" : ""}`}><div><span>{name}</span><b className="num">{tk(value)}</b></div><div className="tr"><i style={{ transform: `scaleX(${value / max})` }} /></div></div>
  );
}

export function PricingPackages({ lang, copy, pack }) {
  const [year, setYear] = useState(true);
  const [sales, setSales] = useState(60000);
  const p = copy.pricing, x = p.compare, tk = n => taka(lang, n);
  const biz = year ? pack.perMonth : pack.monthly;
  const fee = sales * FEE, start = fee <= biz, max = Math.max(fee, biz, 9000);
  const verdict = sales === 0 ? x.none : start ? fill(x.start, { x: tk(biz - fee) }) : fill(x.business, { x: tk(fee - biz) });
  return (
    <>
      <section className="price-top" id="plans"><div className="w">
        <div className="head"><h1>{p.h1[0]}<br />{p.h1[1]}</h1><p className="lead">{p.lead}</p></div>
        <div className="seg" role="group" aria-label={p.period.label}>
          <button type="button" aria-pressed={year} onClick={() => setYear(true)}>{p.period.year}</button>
          <button type="button" aria-pressed={!year} onClick={() => setYear(false)}>{p.period.month}</button>
        </div>
        <PackageCards lang={lang} copy={copy} pack={pack} year={year} />
      </div></section>
      <section className="sec"><div className="w"><div className="panel cmp">
        <div className="cmp-l">
          <h2>{x.h2}</h2>
          <Range id="sale" label={x.sales} value={sales} show={tk(sales)} min={0} max={300000} step={5000} onChange={setSales} />
          <p className="nb">{x.note[0]}<b className="num">{tk(biz / FEE)}</b>{x.note[1]}</p>
        </div>
        <div className="cmp-r">
          <div className="bars"><Bar name={x.startBar} value={fee} max={max} win={start} tk={tk} /><Bar name={p.business.name} value={biz} max={max} win={!start} tk={tk} /></div>
          <div className="verd" aria-live="polite"><Face who="finance" mood="ok" /><span>{verdict}</span></div>
        </div>
      </div></div></section>
    </>
  );
}
