import { useState } from "react";

// Login / Signup popup. `mode` is "login" or "signup".
export default function AuthModal({ mode, setMode, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const isSignup = mode === "signup";

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    setError("");
    setDone(true);
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal card" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>✕</button>

        {done ? (
          <>
            <h3>{isSignup ? "Account created!" : "Logged in!"}</h3>
            <p className="sub">This is a demo — no real account was made.</p>
            <button className="btn btn-orange full" onClick={onClose}>Close</button>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3>{isSignup ? "Create Your Account" : "Log In"}</h3>

            <label>Email address</label>
            <input className="field" type="email" placeholder="you@domain.com" value={email} onChange={(e) => setEmail(e.target.value)} />

            <label>Password</label>
            <input className="field" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />

            {error && <p className="error">{error}</p>}

            <button className="btn btn-orange big full">{isSignup ? "Create Account" : "Log In"}</button>

            <p className="center sub">
              {isSignup ? "Already have an account? " : "Don't have an account? "}
              <a href="#" onClick={(e) => { e.preventDefault(); setMode(isSignup ? "login" : "signup"); }}>
                {isSignup ? "Login" : "Sign up"}
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
