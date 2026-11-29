import { useState } from "react";
import { Icon } from "./Icons";
import { R } from "../ui";
import { plans } from "../data";

export default function Pricing({ onAuth }) {
  const [yearly, setYearly] = useState(false);
  return (
    <section className="sec" id="pricing">
      <div className="wrap">
        <R className="head">
          <div><h2>Simple, Transparent Pricing</h2><p>Choose a plan that fits your trading and investment goals.</p></div>
          <div className="bill">
            <button className={yearly ? "" : "on"} onClick={() => setYearly(false)}>Monthly</button>
            <button className={yearly ? "on" : ""} onClick={() => setYearly(true)}>Yearly</button>
            <span className="save">Save<br />20%</span>
          </div>
        </R>
        <div className="plans">
          {plans.map((p) => (
            <R key={p.name} className={`card plan ${p.cls}`}>
              {p.popular && <span className="pp">Most Popular</span>}
              <h3>{p.name}</h3>
              <p className="d">{p.desc}</p>
              <div className="pr">${yearly ? p.y : p.m}<small>/month</small></div>
              <ul>
                {p.features.map((f) => <li key={f}><Icon name="check" />{f}</li>)}
              </ul>
              <button className={`btn ${p.btnCls}`} onClick={() => onAuth("signup")}>{p.btn}</button>
            </R>
          ))}
        </div>
      </div>
    </section>
  );
}
