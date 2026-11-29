// Three simple info blocks: About, Security and Mobile App.

export function About() {
  const values = [
    ["Our Mission", "Make digital finance open and inclusive."],
    ["Our Vision", "A global, trusted platform for the next generation of investors."],
    ["Our Values", "Security, transparency and user-first innovation."],
  ];
  return (
    <section className="section" id="about">
      <div className="banner">
        <h2>About Coinpect</h2>
        <p className="sub">A modern finance platform built to make crypto simple, secure and accessible for everyone.</p>
        <div className="three-cols mt">
          {values.map(([title, text]) => (
            <div key={title}><b>{title}</b><p className="sub">{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Security() {
  const items = [
    ["Two-Factor Authentication (2FA)", "Add an extra layer of security to your account."],
    ["Cold Storage", "The majority of assets are stored offline."],
    ["Encryption", "Your data is protected with industry-standard encryption."],
  ];
  return (
    <section className="section" id="security">
      <div className="banner glow">
        <h2>Your Security<br />is Our Priority</h2>
        <p className="sub">Enterprise-grade protection to keep your funds and data safe.</p>
        <ul className="sec-list">
          {items.map(([title, text]) => (
            <li key={title}><span className="feature-icon">🛡</span><div><b>{title}</b><small>{text}</small></div></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MobileApp() {
  return (
    <section className="section" id="app">
      <div className="banner glow center">
        <span className="badge">Mobile App</span>
        <h2>Trade Anywhere, Anytime</h2>
        <p className="sub">Get the Coinpect app for a seamless and secure trading experience.</p>
        <div className="stores">
          <a href="#app" className="store"><small>Download on the</small><b>App Store</b></a>
          <a href="#app" className="store"><small>GET IT ON</small><b>Google Play</b></a>
        </div>
      </div>
    </section>
  );
}
