import { useState } from "react";

const links = ["Markets", "Trade", "Portfolio", "Earn", "Learn", "Pricing", "About"];

export default function Navbar({ onAuth }) {
  const [open, setOpen] = useState(false); // is the mobile menu open?

  return (
    <header className="nav">
      <a href="#top" className="logo"><span className="logo-mark">C</span> Coinpect</a>

      <nav className={open ? "menu open" : "menu"} onClick={() => setOpen(false)}>
        {links.map((name) => (
          <a key={name} href={"#" + name.toLowerCase()}>{name}</a>
        ))}
      </nav>

      <div className="nav-buttons">
        <button className="btn btn-dark" onClick={() => onAuth("login")}>Login</button>
        <button className="btn btn-white" onClick={() => onAuth("signup")}>Signup</button>
        <button className="burger" onClick={() => setOpen(!open)}>☰</button>
      </div>
    </header>
  );
}
