import { useState } from "react";
import { allocation, makeSeries } from "../data";
import Chart from "./Chart";

// Numbers shown for each time range
const ranges = {
  7: { change: "+3.4% (+$812.40)", trend: 0.5 },
  30: { change: "+6.21% (+$1,453.90)", trend: 0.9 },
  90: { change: "+14.8% (+$3,205.10)", trend: 1.2 },
};

// Builds the donut chart using a CSS conic-gradient
function donutBackground() {
  let start = 0;
  const parts = allocation.map((a) => {
    const part = `${a.color} ${start}% ${start + a.percent}%`;
    start += a.percent;
    return part;
  });
  return `conic-gradient(${parts.join(", ")})`;
}

export default function Portfolio() {
  const [days, setDays] = useState(30);

  return (
    <section className="section" id="portfolio">
      <div className="row-between">
        <div>
          <h2>My Portfolio</h2>
          <p className="sub">Track your assets, performance and overall growth.</p>
        </div>
        <select className="field select" value={days} onChange={(e) => setDays(Number(e.target.value))}>
          <option value={7}>Last 7 Days</option>
          <option value={30}>Last 30 Days</option>
          <option value={90}>Last 90 Days</option>
        </select>
      </div>

      <div className="two-cols">
        <div className="card pad">
          <small>Total Balance</small>
          <div className="huge">$24,860.32</div>
          <span className="up">{ranges[days].change}</span>
          <Chart data={makeSeries(days, 40, ranges[days].trend)} height={180} fill />
        </div>

        <div className="card pad">
          <h3>Asset Allocation</h3>
          <div className="donut-row">
            <div className="donut" style={{ background: donutBackground() }} />
            <ul className="legend">
              {allocation.map((a) => (
                <li key={a.name}><i style={{ background: a.color }} /> {a.name} <b>{a.percent}%</b></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="stats three">
        <div className="card"><small>Total Invested</small><b>$22,340.00</b></div>
        <div className="card"><small>Total Profit</small><b className="up">+$2,520.32</b></div>
        <div className="card"><small>ROI</small><b className="up">+11.29%</b></div>
      </div>
    </section>
  );
}
