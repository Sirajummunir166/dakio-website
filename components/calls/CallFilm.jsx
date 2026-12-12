"use client";

// The 30 second film on /calls (DAKIO_CALLS_PREMIUM_PLAN.md cut 6): one real
// call becoming a summary, a WhatsApp message and a follow-up. Drawn in the
// page, not a video file, so it is sharp, light, and in the page's language.
//
// The call itself is Bangla on both pages (the calls are Bangladeshi); the
// labels and the summary follow the page. Times are scene beats, in ms from
// the start. Reduced motion, or no JS, shows the finished state: every part
// in place, nothing moving. Copy: content/copy/calls.<lang>.js `film`.

import { useEffect, useState } from "react";

// Scene beats: ring, the call's lines one by one, hang up, summary, message, sent, follow-up, hold.
const BEATS = [0, 2600, 4600, 6600, 8600, 10600, 12600, 15000, 17200, 20600, 22800, 25200];
const LOOP = 30000;
const LAST = BEATS.length - 1;

function useBeat(still) {
  const [beat, setBeat] = useState(LAST);
  useEffect(() => {
    if (still) return undefined;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;
    let timers = [];
    const run = () => {
      setBeat(0);
      timers = BEATS.map((at, i) => setTimeout(() => setBeat(i), at));
      timers.push(setTimeout(run, LOOP));
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [still]);
  return beat;
}

const PHONE = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
const CHECK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
const TICKS = <svg viewBox="0 0 28 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 8.5l4 4L14 4M12 12.5l1 0L22 4" /></svg>;
const CLOCK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>;

const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function CallFilm({ f, still = false }) {
  const beat = useBeat(still);
  const lines = f.lines;
  // Beats 1 to 6 bring the six lines; 7 hangs up; 8 the summary; 9 the message; 10 sent; 11 the follow-up.
  const shown = Math.min(lines.length, Math.max(0, beat));
  const ended = beat >= 7;
  const ringing = beat === 0;
  const talk = ended ? 154 : Math.round((shown / lines.length) * 38);
  return (
    <div className="cf" data-beat={beat}>
      <p className="cf-sr">{f.alt}</p>
      <div className="cf-call" aria-hidden="true">
        <div className="cf-call-head">
          <span className={`cf-ring${ringing ? " is-on" : ""}${ended ? " is-off" : ""}`}>{PHONE}</span>
          <div className="cf-who">
            <b>Farhana Akter</b>
            <span>{ringing ? f.calling : ended ? `${f.ended} · ${mmss(154)}` : `${f.live} · ${mmss(talk)}`}</span>
          </div>
          <span className="cf-via">{f.via}</span>
        </div>
        <div className={`cf-notice${beat >= 1 ? " is-in" : ""}`}><span className="cf-dot" />{f.notice}</div>
        <ol className="cf-lines">
          {lines.map((l, i) => (
            <li key={i} className={`cf-line cf-${l.who}${i < shown ? " is-in" : ""}`}>
              <span className="cf-at">{mmss(l.at)}</span>
              <span className="cf-text"><b>{l.who === "agent" ? "Saril" : "Farhana"}</b>{l.t}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="cf-after" aria-hidden="true">
        <div className={`cf-card cf-sum${beat >= 8 ? " is-in" : ""}`}>
          <span className="cf-tag">{f.summary}</span>
          <p>{f.summaryText}</p>
          <p className="cf-next"><b>{f.next}</b> {f.nextText}</p>
        </div>
        <div className={`cf-card cf-wa${beat >= 9 ? " is-in" : ""}`}>
          <span className="cf-tag cf-tag-wa">{f.whatsapp}</span>
          <div className="cf-bubble">
            <span className="cf-photo">{f.photo}</span>
            <p>{f.message}</p>
            <span className={`cf-sent${beat >= 10 ? " is-in" : ""}`}>{beat >= 10 ? <>{f.sent} {TICKS}</> : f.ready}</span>
          </div>
        </div>
        <div className={`cf-card cf-follow${beat >= 11 ? " is-in" : ""}`}>
          <span className="cf-follow-icon">{CLOCK}</span>
          <div><b>{f.follow}</b><span>{f.followWhen}</span></div>
          <span className="cf-follow-ok">{CHECK}</span>
        </div>
      </div>
    </div>
  );
}
