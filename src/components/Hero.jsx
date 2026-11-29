import { Icon } from "./Icons";

// Shipping-container tower: [label, variant (o = orange sides, d = orange door), rotateY, offsetX]
const BOXES = [["BTC", "o", -26, 0], ["USD", "", 14, 30], ["GOLD", "d", -8, -20], ["AAPL", "o", 22, 25], ["ETH", "", -18, -10], ["SOL", "d", 10, 20]];

export default function Hero({ onAuth }) {
  const boxes = [...BOXES, ...BOXES]; // doubled so the loop is seamless
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1><span>Trade with</span><span>Confidence.</span><span>Invest Globally.</span></h1>
          <button className="b-signup" onClick={() => onAuth("signup")}>Sign Up Now</button>
        </div>
        <div className="glow" />
        <div className="stage" aria-hidden="true">
          <div className="rig">
            <div className="track">
              {boxes.map(([t, v, ry, x], i) => (
                <div key={i} className={"box" + (v === "o" ? " o" : "")} style={{ "--ry": `${ry}deg`, "--x": `${x}px` }}>
                  <div className="face f-front">{v === "d" && <i className="door" />}<span>{t}</span></div>
                  <div className="face f-right" />
                  <div className="face f-left" />
                  <div className="face f-top" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="orb" aria-hidden="true" />
        <div className="rim" aria-hidden="true" />
      </section>

      <div className="feat-row">
        <div className="wrap">
          <div className="fr"><Icon name="shield" /><div><b>Secure &amp; Trusted</b><small>Industry-grade security</small></div></div>
          <div className="fr"><Icon name="bolt" /><div><b>Low Fees</b><small>Trade more, pay less</small></div></div>
          <div className="fr"><Icon name="bars" /><div><b>Real-Time Data</b><small>Markets at your fingertips</small></div></div>
        </div>
      </div>
    </>
  );
}
