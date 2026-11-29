const features = [
  { icon: "🛡", title: "Secure & Trusted", text: "Industry-grade security" },
  { icon: "⚡", title: "Low Fees", text: "Trade more, pay less" },
  { icon: "📊", title: "Real-Time Data", text: "Markets at your fingertips" },
];

export default function Hero({ onAuth }) {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-text">
          <h1>Trade with<br />Confidence.<br />Invest Globally.</h1>
          <button className="btn btn-white big" onClick={() => onAuth("signup")}>Sign Up Now</button>
        </div>

        {/* Floating "containers" on the right, animated with CSS */}
        <div className="hero-art">
          {["BTC", "ETH", "GOLD"].map((label, i) => (
            <div key={label} className={"crate crate-" + i}>{label}</div>
          ))}
          <div className="orb" />
        </div>
      </section>

      <div className="features">
        {features.map((f) => (
          <div key={f.title} className="feature">
            <span className="feature-icon">{f.icon}</span>
            <div><b>{f.title}</b><small>{f.text}</small></div>
          </div>
        ))}
      </div>
    </>
  );
}
