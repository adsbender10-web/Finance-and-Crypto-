import { createContext, createElement, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Icon } from "./components/Icons";

// ---------- Toast ----------
const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const timer = useRef();
  const toast = useCallback((m) => {
    setMsg(m);
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 2600);
  }, []);
  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className={"toast" + (show ? " show" : "")} role="status">
        <Icon name="check" />
        <span>{msg}</span>
      </div>
    </ToastCtx.Provider>
  );
}

// ---------- Scroll reveal ----------
// <R as="div" className="card">…</R> renders an element that fades in once it scrolls into view.
export function R({ as = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (setSeen(true), io.disconnect())),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return createElement(as, { ref, className: `${className} reveal${seen ? " in" : ""}`, ...rest }, children);
}

// Coin bubble used in tables and lists
export function Coin({ col, l, dk, className = "coin" }) {
  return (
    <span className={className} style={{ background: col, ...(dk ? { color: "#111" } : {}) }}>
      {l}
    </span>
  );
}

export function SearchBox({ placeholder, value, onChange }) {
  return (
    <label className="search">
      <Icon name="search" style={{ width: 17, height: 17 }} />
      <input type="search" placeholder={placeholder} aria-label={placeholder.replace(/\.\.\.$/, "")} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
