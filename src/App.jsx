import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Markets from "./components/Markets";
import Trade from "./components/Trade";
import Portfolio from "./components/Portfolio";
import Earn from "./components/Earn";
import Learn from "./components/Learn";
import Pricing from "./components/Pricing";
import Insights from "./components/Insights";
import { About, Security, MobileApp } from "./components/Banners";
import AuthModal from "./components/AuthModal";

export default function App() {
  // null = popup closed, "login" or "signup" = popup open
  const [authMode, setAuthMode] = useState(null);

  return (
    <>
      <Navbar onAuth={setAuthMode} />
      <main>
        <Hero onAuth={setAuthMode} />
        <Markets />
        <Trade onAuth={setAuthMode} />
        <Portfolio />
        <Earn onAuth={setAuthMode} />
        <Learn />
        <Pricing onAuth={setAuthMode} />
        <About />
        <Insights />
        <Security />
        <MobileApp />
      </main>

      <footer>© 2026 Coinpect. Crypto assets are volatile; this is not financial advice.</footer>

      {authMode && <AuthModal mode={authMode} setMode={setAuthMode} onClose={() => setAuthMode(null)} />}
    </>
  );
}
