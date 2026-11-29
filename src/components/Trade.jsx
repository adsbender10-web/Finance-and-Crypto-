import { useState } from "react";
import { makeSeries } from "../data";
import Chart from "./Chart";

const PRICE = 68420;

export default function Trade({ onAuth }) {
  const [side, setSide] = useState("Buy");
  const [orderType, setOrderType] = useState("Market");
  const [amount, setAmount] = useState(1000);

  const btcAmount = (amount / PRICE).toFixed(5);

  return (
    <section className="section" id="trade">
      <div className="card ticker">
        <b><span className="coin" style={{ background: "#f7931a" }}>₿</span> BTC/USDT</b>
        <span className="big-price">${PRICE.toLocaleString()} <span className="up">+3.21%</span></span>
        <span><small>24h High</small><br />$69,120</span>
        <span><small>24h Low</small><br />$65,230</span>
      </div>

      <div className="trade-grid">
        <div className="card">
          <Chart data={makeSeries(5, 60, 0.4)} height={320} fill />
        </div>

        <div className="card order">
          <div className="two">
            {["Buy", "Sell"].map((s) => (
              <button key={s} className={side === s ? "side on " + s : "side"} onClick={() => setSide(s)}>{s}</button>
            ))}
          </div>

          <div className="tabs">
            {["Market", "Limit", "Stop"].map((t) => (
              <button key={t} className={orderType === t ? "tab on" : "tab"} onClick={() => setOrderType(t)}>{t}</button>
            ))}
          </div>

          <label>Amount (USDT)</label>
          <input className="field" type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />

          <div className="percent">
            {[0.25, 0.5, 0.75, 1].map((p) => (
              <button key={p} onClick={() => setAmount(12500 * p)}>{p * 100}%</button>
            ))}
          </div>

          <button className={"btn big full " + (side === "Buy" ? "btn-green" : "btn-red")} onClick={() => onAuth("login")}>
            {side} BTC
          </button>
          <small className="center">≈ {btcAmount} BTC ({orderType} order)</small>
        </div>
      </div>
    </section>
  );
}
