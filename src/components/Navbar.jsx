import { Icon } from "./Icons";

export const Logo = () => (
  <a href="#top" className="logo" aria-label="Coinpect home">
    <svg viewBox="0 0 32 32">
      <path d="M24 9a10 10 0 1 0 0 14" fill="none" stroke="#ff8a1f" strokeWidth="6" strokeLinecap="round" />
    </svg>
    Coinpect
  </a>
);

const menus = [
  ["Company", [["#about", "About"], ["#pricing", "Pricing"], ["#security", "Security"], ["#app", "Mobile App"]]],
  ["Trading", [["#markets", "Markets"], ["#trade", "Trade"], ["#portfolio", "Portfolio"]]],
  ["Program", [["#earn", "Earn / Staking"], ["#learn", "Learn"], ["#insights", "Insights"]]],
];

const mobileLinks = [
  ["#top", "Home"], ["#markets", "Markets"], ["#trade", "Trade"], ["#portfolio", "Portfolio"], ["#earn", "Earn"], ["#learn", "Learn"],
  ["#pricing", "Pricing"], ["#about", "About"], ["#insights", "Insights"], ["#security", "Security"], ["#app", "Mobile App"],
];

export default function Navbar({ onAuth, menuOpen, setMenuOpen }) {
  const auth = (m) => {
    setMenuOpen(false);
    onAuth(m);
  };
  return (
    <>
      <header className="nav">
        <div className="nav-in">
          <Logo />
          <ul className="menu">
            <li><a href="#top">Home</a></li>
            {menus.map(([label, links]) => (
              <li className="has-dd" key={label}>
                <button type="button">{label} <Icon name="chev" /></button>
                <div className="dd">
                  {links.map(([href, t]) => <a key={href} href={href}>{t}</a>)}
                </div>
              </li>
            ))}
          </ul>
          <div className="nav-cta">
            <button className="b-login" onClick={() => auth("login")}>Login</button>
            <button className="b-signup" onClick={() => auth("signup")}>Signup</button>
            <button className="burger" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
          </div>
        </div>
      </header>

      <div className={"mnav" + (menuOpen ? " open" : "")}>
        <button className="x burger" aria-label="Close menu" onClick={() => setMenuOpen(false)}><Icon name="x" /></button>
        {mobileLinks.map(([href, t]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{t}</a>)}
        <button className="btn btn-or" onClick={() => auth("signup")}>Signup</button>
        <button className="btn btn-line" onClick={() => auth("login")}>Login</button>
      </div>
    </>
  );
}
