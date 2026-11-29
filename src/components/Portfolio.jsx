import { useMemo, useState } from "react";
import { R } from "../ui";
import { allocation } from "../data";
import { areaSvg, fmt, series } from "../lib";

const RANGES = { 7: [3.4, 812.4, 0.5], 30: [6.21, 1453.9, 0.9], 90: [14.8, 3205.1, 1.2] };

export default function Portfolio() {
  const [days, setDays] = useState(30);
  const [hover, setHover] = useState(-1);
  const [pct, gain, drift] = RANGES[days];
  const line = useMemo(() => areaSvg(series(11 + days, Math.min(days * 2, 50), 5, drift), 600, 200, "pfg"), [days, drift]);

  let off = 0;
  const arcs = allocation.map((a, i) => {
    const el = (
      <circle key={i} cx="21" cy="21" r="15.9" fill="none" stroke={a[2]} strokeWidth={hover === i ? 7.5 : 5.5}
        strokeDasharray={`${a[1] - 0.8} ${100 - a[1] + 0.8}`} strokeDashoffset={-off} />
    );
    off += a[1];
    return el;
  });

  return (
    <section className="sec" id="portfolio">
      <div className="wrap">
        <R className="head">
          <div><h2>My Portfolio</h2><p>Track your assets, performance and overall growth in real time.</p></div>
          <select className="sel" aria-label="Time range" value={days} onChange={(e) => setDays(+e.target.value)}>
            <option value="7">Last 7 Days</option><option value="30">Last 30 Days</option><option value="90">Last 90 Days</option>
          </select>
        </R>
        <R className="pgrid">
          <div className="card bal">
            <small>Total Balance</small>
            <div className="v">$24,860.32</div>
            <div className="c up">+{pct}% (+${fmt(gain)})</div>
            <svg id="pfline" viewBox="0 0 600 200" preserveAspectRatio="none" dangerouslySetInnerHTML={{ __html: line }} />
          </div>
          <div className="card alloc">
            <h3>Asset Allocation</h3>
            <div className="donut">
              <svg viewBox="0 0 42 42">
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="#1c1c20" strokeWidth="5.5" />
                {arcs}
              </svg>
              <ul className="leg">
                {allocation.map((a, i) => (
                  <li key={a[0]} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)}>
                    <i style={{ background: a[2] }} />{a[0]}<b>{a[1].toFixed(1)}%</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </R>
        <R className="kpis">
          <div className="card kpi"><small>Total Invested</small><b>$22,340.00</b></div>
          <div className="card kpi"><small>Total Profit</small><b className="up">+$2,520.32</b></div>
          <div className="card kpi"><small>ROI</small><b className="up">+11.29%</b></div>
        </R>
      </div>
    </section>
  );
}
