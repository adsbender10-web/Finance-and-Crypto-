import { useState } from "react";
import { coins, makeSeries } from "../data";
import Chart from "./Chart";

const tabs = ["All", "Watchlist", "Gainers", "Losers"];

export default function Markets() {
  const [tab, setTab] = useState("All");
  const [search, setSearch] = useState("");
  const [watchlist, setWatchlist] = useState(["BTC", "ETH"]);

  // Add or remove a coin from the watchlist
  function toggleStar(symbol) {
    if (watchlist.includes(symbol)) setWatchlist(watchlist.filter((s) => s !== symbol));
    else setWatchlist([...watchlist, symbol]);
  }

  // Filter the coins by tab and by the search box
  const shown = coins
    .filter((c) => (c.name + c.symbol).toLowerCase().includes(search.toLowerCase()))
    .filter((c) => {
      if (tab === "Watchlist") return watchlist.includes(c.symbol);
      if (tab === "Gainers") return c.change > 0;
      if (tab === "Losers") return c.change < 0;
      return true;
    });

  return (
    <section className="section" id="markets">
      <h2>Markets</h2>
      <p className="sub">Real-time prices, charts, and market insights for top crypto assets.</p>

      <div className="stats">
        <div className="card"><small>Total Market Cap</small><b>$2.59T</b><span className="up">+3.12%</span></div>
        <div className="card"><small>24h Volume</small><b>$98.41B</b><span className="up">+9.23%</span></div>
        <div className="card"><small>BTC Dominance</small><b>53.7%</b><span className="up">+0.21%</span></div>
        <div className="card"><small>Fear & Greed</small><b>72</b><span className="up">Greed</span></div>
      </div>

      <div className="bar">
        <div className="tabs">
          {tabs.map((t) => (
            <button key={t} className={tab === t ? "tab on" : "tab"} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <input className="search" placeholder="Search assets..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr><th>Asset</th><th>Price</th><th>24h %</th><th>Market Cap</th><th>Volume</th><th>Last 7d</th></tr>
          </thead>
          <tbody>
            {shown.map((c) => (
              <tr key={c.symbol}>
                <td>
                  <span className="coin" style={{ background: c.color }}>{c.letter}</span> {c.name} <small>{c.symbol}</small>
                  <button className={watchlist.includes(c.symbol) ? "star on" : "star"} onClick={() => toggleStar(c.symbol)}>★</button>
                </td>
                <td>${c.price.toLocaleString()}</td>
                <td className={c.change >= 0 ? "up" : "down"}>{c.change >= 0 ? "+" : ""}{c.change}%</td>
                <td>{c.cap}</td>
                <td>{c.volume}</td>
                <td style={{ width: 120 }}>
                  <Chart data={makeSeries(c.price, 20, c.change)} color={c.change >= 0 ? "#22c55e" : "#ef4444"} height={30} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <p className="empty">No assets found.</p>}
      </div>
    </section>
  );
}
