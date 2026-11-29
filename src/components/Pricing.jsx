import { useState } from "react";
import { plans } from "../data";

export default function Pricing({ onAuth }) {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="section" id="pricing">
      <div className="row-between">
        <div>
          <h2>Simple, Transparent Pricing</h2>
          <p className="sub">Choose a plan that fits your trading and investment goals.</p>
        </div>
        <div className="tabs">
          <button className={!yearly ? "tab on" : "tab"} onClick={() => setYearly(false)}>Monthly</button>
          <button className={yearly ? "tab on" : "tab"} onClick={() => setYearly(true)}>Yearly (Save 20%)</button>
        </div>
      </div>

      <div className="three-cols">
        {plans.map((p) => (
          <div key={p.name} className={p.popular ? "card plan popular" : "card plan"}>
            {p.popular && <span className="ribbon">Most Popular</span>}
            <h3>{p.name}</h3>
            <p className="sub">{p.text}</p>
            <div className="price">${yearly ? p.yearly : p.monthly}<small>/month</small></div>
            <ul>
              {p.features.map((f) => <li key={f}>✓ {f}</li>)}
            </ul>
            <button className={p.popular ? "btn btn-orange full" : "btn btn-dark full"} onClick={() => onAuth("signup")}>
              {p.button}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
