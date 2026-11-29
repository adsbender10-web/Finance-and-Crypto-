import { useState } from "react";
import { Icon } from "./Icons";
import { R, Coin, SearchBox, useToast } from "../ui";
import { big, priceFmt, sparkPoints } from "../lib";

const TABS = [["all", "All Assets"], ["watch", "Watchlist"], ["trend", "Trending"], ["gain", "Gainers"], ["lose", "Losers"]];

export default function Markets({ coins, setCoins, mcap, mvol, tick }) {
  const toast = useToast();
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  let rows = coins.map((c, i) => ({ ...c, i }));
  if (query) rows = rows.filter((c) => (c.s + " " + c.n).toLowerCase().includes(query));
  if (filter === "watch") rows = rows.filter((c) => c.w);
  if (filter === "trend") rows = rows.slice().sort((x, y) => y.v - x.v).slice(0, 5);
  if (filter === "gain") rows = rows.filter((c) => c.c > 0).sort((x, y) => y.c - x.c);
  if (filter === "lose") rows = rows.filter((c) => c.c < 0).sort((x, y) => x.c - y.c);

  const toggleStar = (i) => {
    const c = coins[i];
    toast(c.s + (c.w ? " removed from" : " added to") + " watchlist");
    setCoins((cs) => cs.map((x, k) => (k === i ? { ...x, w: x.w ? 0 : 1 } : x)));
  };

  return (
    <section className="sec" id="markets">
      <div className="wrap">
        <R className="head"><div><h2>Markets</h2><p>Real-time prices, charts, and market insights for top crypto assets.</p></div></R>
        <R className="stats">
          <div className="card stat"><small>Total Market Cap</small><b>${mcap.toFixed(2)}T</b><span className="up">+3.12%</span></div>
          <div className="card stat"><small>24h Volume</small><b>${mvol.toFixed(2)}B</b><span className="up">+9.23%</span></div>
          <div className="card stat"><small>BTC Dominance</small><b>53.7%</b><span className="up">+0.21%</span></div>
          <div className="card stat fg">
            <div><small>Fear &amp; Greed</small><b>72</b><span className="up">Greed</span></div>
            <svg viewBox="0 0 110 64">
              <path d="M10 58a45 45 0 0 1 90 0" fill="none" stroke="#2a2a2f" strokeWidth="9" strokeLinecap="round" />
              <path d="M10 58a45 45 0 0 1 90 0" fill="none" stroke="#22c55e" strokeWidth="9" strokeLinecap="round" strokeDasharray="102 200" />
            </svg>
          </div>
        </R>
        <R className="mt-bar">
          <div className="tabs">
            {TABS.map(([f, t]) => (
              <button key={f} className={"tab" + (filter === f ? " on" : "")} onClick={() => setFilter(f)}>{t}</button>
            ))}
          </div>
          <SearchBox placeholder="Search assets..." value={q} onChange={setQ} />
        </R>
        <R className="card tw">
          <table>
            <thead><tr><th>#</th><th>Asset</th><th>Price</th><th>24h %</th><th>Market Cap</th><th>Volume (24h)</th><th></th></tr></thead>
            <tbody>
              {rows.map((c, k) => {
                const up = c.c >= 0;
                return (
                  <tr key={c.s}>
                    <td>{k + 1}</td>
                    <td>
                      <div className="as">
                        <Coin {...c} />{c.n} <small>{c.s}</small>
                        <button className={"starb" + (c.w ? " on" : "")} aria-label={`Toggle ${c.s} in watchlist`} onClick={() => toggleStar(c.i)}><Icon name="star" /></button>
                      </div>
                    </td>
                    <td key={tick} className={"px" + (tick ? (c.dir >= 0 ? " fl-up" : " fl-dn") : "")}>${priceFmt(c.p)}</td>
                    <td className={"ch " + (up ? "up" : "dn")}>{up ? "+" : ""}{c.c.toFixed(2)}%</td>
                    <td>{big(c.m)}</td>
                    <td>{big(c.v)}</td>
                    <td className="sp">
                      <svg className="spark" viewBox="0 0 100 30"><polyline fill="none" stroke={up ? "#22c55e" : "#ef4444"} strokeWidth="1.8" strokeLinejoin="round" points={sparkPoints(c.sp)} /></svg>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {rows.length === 0 && (
            <div className="empty">{filter === "watch" && !query ? "Your watchlist is empty — tap the star next to any asset." : "No assets found."}</div>
          )}
        </R>
      </div>
    </section>
  );
}
