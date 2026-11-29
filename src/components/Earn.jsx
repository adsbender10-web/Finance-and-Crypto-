import { useState } from "react";
import { Icon } from "./Icons";
import { R, Coin, useToast } from "../ui";
import { earnOptions, earnRows } from "../data";
import { coinStackSvg } from "../lib";

export default function Earn({ onAuth }) {
  const toast = useToast();
  const [sel, setSel] = useState("Staking");
  const [filtered, setFiltered] = useState(false); // all rows visible until an option is clicked

  const pick = (k) => {
    setSel(k);
    setFiltered(true);
    if (k === "DeFi") toast("DeFi Earn products are launching soon");
  };
  const visible = (k) => !filtered || sel === "DeFi" || k === sel;

  return (
    <section className="sec" id="earn">
      <div className="wrap">
        <R className="earn-top">
          <div>
            <div className="head" style={{ margin: 0 }}><div><h2>Earn with Your Crypto</h2><p>Put your assets to work and earn passive income effortlessly.</p></div></div>
            <div className="eopts">
              {earnOptions.map((o) => (
                <button key={o.k} className={"eopt" + (sel === o.k ? " on" : "")} onClick={() => pick(o.k)}>
                  <i><Icon name={o.icon} /></i>
                  <div><b>{o.title}</b><span>{o.text}</span></div>
                </button>
              ))}
            </div>
          </div>
          <svg className="coinstack" viewBox="0 0 300 250" aria-hidden="true" dangerouslySetInnerHTML={{ __html: coinStackSvg }} />
        </R>
        <R as="h3" className="opp-h">Popular Earning Opportunities</R>
        <R className="card opp">
          <div className="row hd"><span>Asset</span><span>Est. APY</span><span className="typ">Type</span><span style={{ width: 104 }} /></div>
          {earnRows.map((r) => (
            <div key={r.s} className={"row" + (visible(r.k) ? "" : " hide")}>
              <div className="as"><Coin {...r} />{r.n} <small>{r.s}</small></div>
              <span className="apy">{r.apy}</span>
              <span className="typ"><span className="pill">{r.k}</span></span>
              <button className="btn btn-orline btn-sm" onClick={() => onAuth("signup")}>Stake Now</button>
            </div>
          ))}
        </R>
      </div>
    </section>
  );
}
