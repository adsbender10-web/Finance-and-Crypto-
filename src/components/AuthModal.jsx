import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icons";
import { R, useToast } from "../ui";
import { mountainsSvg } from "../lib";

function Field({ label, bad, error, children }) {
  return (
    <div className={"fld" + (bad ? " bad" : "")}>
      <label>{label}</label>
      <div className="inp">{children}</div>
      <div className="err">{error}</div>
    </div>
  );
}

// Email + password form with validation. mode: "login" | "signup"
function AuthForm({ mode, onDone, emailRef }) {
  const toast = useToast();
  const su = mode === "signup";
  const [em, setEm] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [bad, setBad] = useState({});

  useEffect(() => setBad({}), [mode]);

  const submit = (e) => {
    e.preventDefault();
    const b = { em: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.trim()), pw: pw.trim().length < 8 };
    setBad(b);
    if (b.em || b.pw) return;
    setEm(""); setPw("");
    onDone?.();
    toast(su ? "Account created (demo) — welcome to Coinpect!" : "Logged in (demo)");
  };

  return (
    <form className="fm" noValidate onSubmit={submit}>
      <Field label="Email address" bad={bad.em} error="Enter a valid email address.">
        <input ref={emailRef} type="email" autoComplete="email" placeholder="you@domain.com" value={em} onChange={(e) => setEm(e.target.value)} />
      </Field>
      <Field label="Password" bad={bad.pw} error="Password must be at least 8 characters.">
        <input type={show ? "text" : "password"} autoComplete={su ? "new-password" : "current-password"} placeholder="••••••••••" value={pw} onChange={(e) => setPw(e.target.value)} />
        <button type="button" className="eye" aria-label="Show password" onClick={() => setShow((s) => !s)}><Icon name="eye" /></button>
      </Field>
      {!su && <a href="#" className="forgot" onClick={(e) => { e.preventDefault(); toast("Password reset link sent (demo)"); }}>Forgot password?</a>}
      <button className="btn btn-or">{su ? "Create Account" : "Log In"}</button>
    </form>
  );
}

function OAuth({ verb }) {
  const toast = useToast();
  return (
    <div className="oauth">
      <button type="button" onClick={() => toast(`Google ${verb} is a demo`)}><svg><use href="#i-g" /></svg>Continue with Google</button>
      <button type="button" onClick={() => toast(`GitHub ${verb} is a demo`)}><Icon name="gh" style={{ width: 18, height: 18 }} />Continue with GitHub</button>
    </div>
  );
}

function MountainArt({ seed, title, text, titleId }) {
  const art = useMemo(() => mountainsSvg(seed, 600, 540, { sunX: 470, sunY: 60 }), [seed]);
  return (
    <div className="art">
      <svg className="mtn" viewBox="0 0 600 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
      <div className="tx"><h2 id={titleId}>{title}</h2><p>{text}</p></div>
    </div>
  );
}

// Section 12 — inline "Create Your Account"
export function Join({ onAuth }) {
  return (
    <section className="sec" id="join" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <R className="split">
          <MountainArt seed={40} title="Join Coinpect" text="Start your crypto journey in minutes." />
          <div className="frm">
            <h3>Create Your Account</h3>
            <OAuth verb="sign-up" />
            <div className="orl">or sign up with email</div>
            <AuthForm mode="signup" />
            <p className="swap">Already have an account? <button type="button" onClick={() => onAuth("login")}>Login</button></p>
          </div>
        </R>
      </div>
    </section>
  );
}

// Section 13 — Login / Signup popup
export default function AuthModal({ mode, setMode, onClose }) {
  const su = mode === "signup";
  const emailRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => emailRef.current?.focus(), 60);
    return () => { document.body.style.overflow = ""; clearTimeout(t); };
  }, []);

  return (
    <div className="ov open" role="dialog" aria-modal="true" aria-labelledby="lt" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="split">
        <button className="mx" aria-label="Close" onClick={onClose}><Icon name="x" /></button>
        <MountainArt seed={47} title={su ? "Join Coinpect" : "Welcome Back"} text={su ? "Start your crypto journey in minutes." : "Log in to your Coinpect account."} />
        <div className="frm">
          <h3 id="lt">{su ? "Create Your Account" : "Log In"}</h3>
          <OAuth verb={su ? "sign-up" : "sign-in"} />
          <div className="orl">{su ? "or sign up with email" : "or login with email"}</div>
          <AuthForm mode={mode} onDone={onClose} emailRef={emailRef} />
          <p className="swap">
            {su ? "Already have an account? " : "Don't have an account? "}
            <button type="button" onClick={() => setMode(su ? "login" : "signup")}>{su ? "Login" : "Sign up"}</button>
          </p>
        </div>
      </div>
    </div>
  );
}
