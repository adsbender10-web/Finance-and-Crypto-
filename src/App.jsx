import { useEffect, useState } from "react";
import { IconSprite, Icon } from "./components/Icons";
import Navbar, { Logo } from "./components/Navbar";
import Hero from "./components/Hero";
import Markets from "./components/Markets";
import Trade from "./components/Trade";
import Portfolio from "./components/Portfolio";
import Earn from "./components/Earn";
import Learn from "./components/Learn";
import Pricing from "./components/Pricing";
import Insights from "./components/Insights";
import { About, Security, MobileApp } from "./components/Banners";
import AuthModal, { Join } from "./components/AuthModal";
import { ToastProvider } from "./ui";
import { initialCoins } from "./data";

// Simulated live market: nudges every price every 2 seconds.
function useMarket() {
  const [coins, setCoins] = useState(initialCoins);
  const [mcap, setMcap] = useState(2.59);
  const [mvol, setMvol] = useState(98.41);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCoins((cs) =>
        cs.map((c) => {
          const p = Math.max(c.b * 0.92, c.p * (1 + (Math.random() - 0.48) * 0.0014));
          const sp = [...c.sp.slice(1), c.sp[c.sp.length - 1] * (p / c.p)];
          return { ...c, p, c: c.c + ((p - c.p) / c.b) * 100, sp, dir: p - c.p };
        })
      );
      setMcap((m) => m + (Math.random() - 0.5) * 0.004);
      setMvol((v) => v + (Math.random() - 0.45) * 0.04);
      setTick((t) => t + 1);
    }, 2000);
    return () => clearInterval(id);
  }, []);
  return { coins, setCoins, mcap, mvol, tick };
}

export default function App() {
  const [authMode, setAuthMode] = useState(null); // null | "login" | "signup"
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const market = useMarket();

  const openAuth = (m) => { setMenuOpen(false); setAuthMode(m); };

  useEffect(() => {
    const onScroll = () => setShowTop(scrollY > 800);
    const onKey = (e) => { if (e.key === "Escape") { setAuthMode(null); setMenuOpen(false); } };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
  }, []);

  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <ToastProvider>
      <IconSprite />
      <Navbar onAuth={openAuth} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="top">
        <Hero onAuth={openAuth} />
        <Markets {...market} />
        <Trade btc={market.coins[0]} onAuth={openAuth} />
        <Portfolio />
        <Earn onAuth={openAuth} />
        <Learn />
        <Pricing onAuth={openAuth} />
        <About />
        <Insights />
        <Security />
        <MobileApp />
        <Join onAuth={openAuth} />
      </main>

      <footer>
        <div className="wrap">
          <div><Logo /><small>© 2026 Coinpect. Crypto assets are volatile; this is not financial advice.</small></div>
          <nav>
            {[["#markets", "Markets"], ["#trade", "Trade"], ["#earn", "Earn"], ["#learn", "Learn"], ["#pricing", "Pricing"], ["#about", "About"]].map(([h, t]) => (
              <a key={h} href={h}>{t}</a>
            ))}
          </nav>
        </div>
      </footer>

      {authMode && <AuthModal mode={authMode} setMode={setAuthMode} onClose={() => setAuthMode(null)} />}

      <button className={"totop" + (showTop ? " show" : "")} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}>
        <Icon name="up" />
      </button>
    </ToastProvider>
  );
}
