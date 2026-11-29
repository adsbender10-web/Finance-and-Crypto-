import { useEffect, useRef, useState } from "react";
import { R, useToast } from "../ui";
import { fmt, num, rng } from "../lib";

const TFS = [["1m", 1], ["5m", 2], ["15m", 3], ["1h", 4], ["4h", 5], ["1D", 6]];

function genCandles(seed) {
  const r = rng(seed * 131), n = 42;
  let p = 66000;
  const a = [];
  for (let i = 0; i < n; i++) {
    const o = p, m = (r() - 0.43) * 700, c = o + m, h = Math.max(o, c) + r() * 320, l = Math.min(o, c) - r() * 320;
    a.push({ o, c, h, l, v: 0.3 + r() * 0.7 });
    p = c;
  }
  const k = 68420 - a[n - 1].c;
  a.forEach((x) => { x.o += k; x.c += k; x.h += k; x.l += k; });
  return a;
}

function drawChart(cv, candles) {
  const cx = cv.getContext("2d");
  const d = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  if (!W) return;
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  cx.setTransform(d, 0, 0, d, 0, 0);
  cx.clearRect(0, 0, W, H);
  const pr = 74, pb = 30, pt = 10, vh = 46, cw = W - pr, ch = H - pb - pt - vh - 8;
  const mn = Math.min(...candles.map((c) => c.l)) - 150, mx = Math.max(...candles.map((c) => c.h)) + 150, rg = mx - mn, y = (v) => pt + ((mx - v) / rg) * ch;
  cx.font = "12px Inter,system-ui";
  const step = 1000, s0 = Math.ceil(mn / step) * step;
  for (let v = s0; v <= mx; v += step) {
    const yy = y(v);
    cx.strokeStyle = "#18181c"; cx.beginPath(); cx.moveTo(0, yy); cx.lineTo(cw, yy); cx.stroke();
    cx.fillStyle = "#7c7c85"; cx.textAlign = "left"; cx.fillText(fmt(v, 0), cw + 12, yy + 4);
  }
  const sw = cw / candles.length, bw = Math.max(3, sw * 0.56), vb = H - pb;
  candles.forEach((c, i) => {
    const x = i * sw + sw / 2, up = c.c >= c.o, col = up ? "#22c55e" : "#ef4444";
    cx.strokeStyle = col; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(x, y(c.h)); cx.lineTo(x, y(c.l)); cx.stroke();
    cx.fillStyle = col;
    const t = y(Math.max(c.o, c.c)), b = y(Math.min(c.o, c.c));
    cx.fillRect(x - bw / 2, t, bw, Math.max(2, b - t));
    cx.globalAlpha = 0.45; cx.fillRect(x - bw / 2, vb - c.v * vh, bw, c.v * vh); cx.globalAlpha = 1;
  });
  cx.fillStyle = "#7c7c85"; cx.textAlign = "center";
  ["12:00", "18:00", "28 Nov", "06:00", "12:00"].forEach((t, i) => cx.fillText(t, cw * (i * 0.22 + 0.06), H - 8));
  const last = candles[candles.length - 1], ly = y(last.c);
  cx.setLineDash([3, 4]); cx.strokeStyle = "rgba(34,197,94,.6)"; cx.beginPath(); cx.moveTo(0, ly); cx.lineTo(cw, ly); cx.stroke(); cx.setLineDash([]);
  cx.fillStyle = "#22c55e";
  const rx = cw + 4, rw = pr - 6;
  cx.beginPath(); cx.roundRect ? cx.roundRect(rx, ly - 11, rw, 22, 5) : cx.rect(rx, ly - 11, rw, 22); cx.fill();
  cx.fillStyle = "#03140a"; cx.font = "600 12px Inter,system-ui"; cx.textAlign = "center"; cx.fillText(fmt(last.c, 0), rx + rw / 2, ly + 4);
}

export default function Trade({ btc, onAuth }) {
  const toast = useToast();
  const price = btc.p;
  const [tf, setTf] = useState(5);
  const [side, setSide] = useState("buy");
  const [ot, setOt] = useState("market");
  const [amt, setAmt] = useState("1,000");
  const [limitPx, setLimitPx] = useState("68420");
  const cvRef = useRef(null);
  const candles = useRef(genCandles(5));
  const amtRef = useRef(null);

  useEffect(() => { candles.current = genCandles(tf); }, [tf]);

  useEffect(() => {
    const c = candles.current[candles.current.length - 1];
    c.c = price; c.h = Math.max(c.h, price); c.l = Math.min(c.l, price);
    drawChart(cvRef.current, candles.current);
  }, [price, tf]);

  useEffect(() => {
    const onResize = () => drawChart(cvRef.current, candles.current);
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, []);

  const a = num(amt), p = ot === "market" ? price : num(limitPx) || price;
  const est = a > 0 ? (side === "buy" ? `≈ ${fmt(a / p, 5)} BTC` : `≈ ${fmt(a / p, 5)} BTC sold for ${fmt(a)} USDT`) : "Enter an amount";
  const up = btc.c >= 0;

  const submit = () => {
    if (a <= 0) { toast("Enter an amount first"); amtRef.current?.focus(); return; }
    toast("Log in to place your order");
    onAuth("login");
  };

  return (
    <section className="sec" id="trade" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <R className="card tbar">
          <div className="pair"><span className="coin" style={{ background: "#f7931a" }}>₿</span>BTC/USDT</div>
          <div className="px">${fmt(price)}<span className={"chg " + (up ? "up" : "dn")}>{up ? "+" : ""}{btc.c.toFixed(2)}%</span></div>
          <div className="m">
            <div><small>24h High</small><b>${fmt(Math.max(69120, price))}</b></div>
            <div><small>24h Low</small><b>${fmt(Math.min(65230, price))}</b></div>
            <div><small>24h Volume</small><b>$28.11B</b></div>
          </div>
        </R>
        <R className="tgrid">
          <div className="card chart">
            <div className="tfs">
              {TFS.map(([t, s]) => <button key={t} className={"tf" + (tf === s ? " on" : "")} onClick={() => setTf(s)}>{t}</button>)}
            </div>
            <canvas id="candle" ref={cvRef} aria-label="BTC/USDT candlestick chart" />
          </div>
          <div className="card ord">
            <div className="seg">
              <button className={"buy" + (side === "buy" ? " on" : "")} onClick={() => setSide("buy")}>Buy</button>
              <button className={"sell" + (side === "sell" ? " on" : "")} onClick={() => setSide("sell")}>Sell</button>
            </div>
            <div className="otype">
              {["market", "limit", "stop"].map((o) => (
                <button key={o} className={ot === o ? "on" : ""} onClick={() => setOt(o)}>{o[0].toUpperCase() + o.slice(1)}</button>
              ))}
            </div>
            {ot !== "market" && (
              <div className="fld">
                <label>{ot === "limit" ? "Limit Price (USDT)" : "Stop Price (USDT)"}</label>
                <div className="inp"><input type="number" inputMode="decimal" value={limitPx} onChange={(e) => setLimitPx(e.target.value)} /><span>USDT</span></div>
              </div>
            )}
            <div className="fld">
              <label htmlFor="amt">Amount (USDT)</label>
              <div className="inp">
                <input id="amt" ref={amtRef} type="text" inputMode="decimal" value={amt} onChange={(e) => setAmt(e.target.value)}
                  onBlur={() => { const v = num(amt); setAmt(v ? fmt(v, v % 1 ? 2 : 0) : ""); }} />
              </div>
            </div>
            <div className="pcts">
              {[0.25, 0.5, 0.75, 1].map((f) => <button key={f} onClick={() => setAmt(fmt(12500 * f, 0))}>{f * 100}%</button>)}
            </div>
            <button className={"submit" + (side === "sell" ? " sell" : "")} onClick={submit}>{side === "buy" ? "Buy" : "Sell"} BTC</button>
            <p className="hint">{est}</p>
          </div>
        </R>
      </div>
    </section>
  );
}
