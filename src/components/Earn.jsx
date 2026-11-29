import { useState } from "react";
import { earnOptions, earnRows } from "../data";

export default function Earn({ onAuth }) {
  const [selected, setSelected] = useState("Staking");

  return (
    <section className="section" id="earn">
      <h2>Earn with Your Crypto</h2>
      <p className="sub">Put your assets to work and earn passive income effortlessly.</p>

      <div className="three-cols">
        {earnOptions.map((o) => (
          <button key={o.type} className={selected === o.type ? "option on" : "option"} onClick={() => setSelected(o.type)}>
            <span className="feature-icon">{o.icon}</span>
            <div><b>{o.type}</b><small>{o.text}</small></div>
          </button>
        ))}
      </div>

      <h3 className="mt">Popular Earning Opportunities</h3>
      <div className="card">
        {earnRows.map((r) => (
          <div key={r.symbol} className="earn-row">
            <span><span className="coin" style={{ background: r.color }}>{r.letter}</span> {r.name} <small>{r.symbol}</small></span>
            <b className="up">{r.apy}</b>
            <span className="pill">{r.type}</span>
            <button className="btn btn-outline small" onClick={() => onAuth("signup")}>Stake Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}
