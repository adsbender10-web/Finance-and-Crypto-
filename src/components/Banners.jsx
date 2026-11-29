import { Icon } from "./Icons";
import { R, useToast } from "../ui";
import { areaSvg, buildingSvg, series } from "../lib";

export function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <R className="about">
          <svg className="bld" viewBox="0 0 700 420" preserveAspectRatio="xMaxYMin slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: buildingSvg }} />
          <div className="about-in">
            <h2>About Coinpect</h2>
            <p className="lead">A modern finance platform built to make crypto simple, secure and accessible for everyone.</p>
            <div className="vals">
              <div><Icon name="mission" /><b>Our Mission</b><span>Make digital finance open and inclusive.</span></div>
              <div><Icon name="vision" /><b>Our Vision</b><span>A global, trusted platform for the next generation of investors.</span></div>
              <div><Icon name="values" /><b>Our Values</b><span>Security, transparency and user-first innovation.</span></div>
            </div>
          </div>
        </R>
      </div>
    </section>
  );
}

export function Security() {
  return (
    <section className="sec" id="security" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <R className="banner secu">
          <div>
            <h2>Your Security<br />is Our Priority</h2>
            <p className="lead">Enterprise-grade protection to keep your funds and data safe.</p>
            <ul className="sli">
              <li><i><Icon name="2fa" /></i><div><b>Two-Factor Authentication (2FA)</b><span>Add an extra layer of security to your account.</span></div></li>
              <li><i><Icon name="cold" /></i><div><b>Cold Storage</b><span>The majority of assets are stored offline.</span></div></li>
              <li><i><Icon name="enc" /></i><div><b>Encryption</b><span>Your data is protected with industry-standard encryption.</span></div></li>
            </ul>
          </div>
          <div className="shield" aria-hidden="true">
            <svg viewBox="0 0 300 340">
              <defs>
                <linearGradient id="sh1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc27a" /><stop offset=".45" stopColor="#ff8a1f" /><stop offset="1" stopColor="#8a3a00" /></linearGradient>
                <linearGradient id="sh2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8680f" /><stop offset="1" stopColor="#5a2400" /></linearGradient>
                <linearGradient id="sh3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1dc" /><stop offset="1" stopColor="#ffb35c" /></linearGradient>
              </defs>
              <path d="M150 8 26 52v96c0 82 52 146 124 184 72-38 124-102 124-184V52z" fill="url(#sh1)" />
              <path d="M150 34 50 70v80c0 66 42 120 100 152 58-32 100-86 100-152V70z" fill="url(#sh2)" />
              <path d="M150 34 50 70v80c0 66 42 120 100 152V34z" fill="#fff" opacity=".07" />
              <path d="m98 168 38 38 70-78" fill="none" stroke="#5a2400" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" opacity=".5" transform="translate(4 6)" />
              <path d="m98 168 38 38 70-78" fill="none" stroke="url(#sh3)" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </R>
      </div>
    </section>
  );
}

const phoneChart = areaSvg(series(21, 26, 6, 0.9), 230, 110, "phg", 4);
const phoneCoins = [
  ["₿", "BTC", "#f7931a", "+3.21%"],
  ["Ξ", "ETH", "#627eea", "+4.18%"],
  ["S", "SOL", "linear-gradient(135deg,#9945ff,#14f195)", "+6.43%"],
];

export function MobileApp() {
  const toast = useToast();
  const soon = (m) => (e) => { e.preventDefault(); toast(m); };
  return (
    <section className="sec" id="app" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <R className="banner appb">
          <div className="copy">
            <span className="mbadge">Mobile App</span>
            <h2>Trade Anywhere,<br />Anytime</h2>
            <p className="lead">Get the Coinpect app for a seamless and secure trading experience.</p>
            <div className="stores">
              <a href="#" className="store" onClick={soon("App Store link coming soon")}>
                <svg viewBox="0 0 24 24" fill="#fff"><path d="M16.400 12.700c0-2.400 2-3.500 2-3.600-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.900-.9-3.100-.8c-1.600 0-3 .9-3.800 2.300-1.600 2.800-.4 7 1.200 9.300.8 1.100 1.700 2.400 2.900 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3 .7c1.300 0 2.100-1.100 2.800-2.200.9-1.300 1.200-2.500 1.300-2.600-.1 0-2.400-.9-2.400-3.800zM14.200 5.900c.6-.8 1.100-1.800.9-2.900-.9 0-2 .6-2.700 1.400-.6.700-1.100 1.800-1 2.800 1 .1 2.100-.5 2.800-1.300z" /></svg>
                <div><small>Download on the</small><b>App Store</b></div>
              </a>
              <a href="#" className="store" onClick={soon("Google Play link coming soon")}>
                <svg viewBox="0 0 24 24">
                  <path d="M4 3 14 12 4 21c-.4-.2-.6-.6-.6-1.100V4.100c0-.5.2-.9.6-1.100z" fill="#00d7fe" />
                  <path d="m14 12 3-3-11.500-6.600c-.5-.3-1-.3-1.500-.4z" fill="#00f076" />
                  <path d="m14 12 3 3-11.500 6.600c-.5.3-1 .3-1.500.4z" fill="#ff3a44" />
                  <path d="m17 9 3.600 2.100c.7.4.7 1.400 0 1.800L17 15l-3-3z" fill="#ffd400" />
                </svg>
                <div><small>GET IT ON</small><b>Google Play</b></div>
              </a>
            </div>
          </div>
          <div className="phone-w" aria-hidden="true">
            <div className="phone">
              <div className="screen">
                <div className="notch" />
                <div className="sbar"><span>9:41</span><span>●●● ▮</span></div>
                <div className="lbl">Portfolio</div>
                <div className="v">$24,860.32</div>
                <div className="c">+6.21% (+$1,453.90)</div>
                <svg viewBox="0 0 230 110" style={{ width: "100%", height: 110, margin: "10px 0 14px" }} preserveAspectRatio="none" dangerouslySetInnerHTML={{ __html: phoneChart }} />
                {phoneCoins.map(([l, s, col, ch]) => (
                  <div className="rw" key={s}>
                    <div className="as"><span className="coin" style={{ background: col }}>{l}</span>{s}</div>
                    <b className="up">{ch}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </R>
      </div>
    </section>
  );
}
