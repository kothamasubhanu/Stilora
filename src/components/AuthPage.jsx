import { useEffect, useRef, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

export default function AuthPage() {
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const redirectTimer = useRef(null);
  const initial =
    params.get("mode") === "register" || location.pathname === "/register"
      ? "register"
      : "login";
  const [mode, setMode] = useState(initial);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    return () => clearTimeout(redirectTimer.current);
  }, []);

  function redirectHome() {
    setSuccess(true);
    redirectTimer.current = setTimeout(
      () => navigate(location.state?.from || "/", { replace: true }),
      1500,
    );
  }

  async function submit(event) {
    event.preventDefault();
    if (success) return;
    try {
      const res = await fetch(`http://localhost:8000/api/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(typeof data.detail === "string" ? data.detail : "Please check your details.");
        return;
      }
      localStorage.setItem("stilora-demo-session", JSON.stringify(data));
      setMessage("Success! Redirecting to home...");
      redirectHome();
    } catch {
      setMessage("Cannot reach the server. Is the backend running?");
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          stilora<span>.</span>
        </Link>
        <p className="eyebrow mt-4">YOUR PERSONAL STYLE STUDIO</p>
        <h1>{mode === "login" ? "Welcome back." : "Join the Stilora edit."}</h1>
        <p className="text-secondary">
          {mode === "login"
            ? "Sign in to continue your style journey."
            : "Create an account to keep your favourites and looks close."}
        </p>
        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => {
              setMode("login");
              setMessage("");
            }}
          >
            LOGIN
          </button>
          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => {
              setMode("register");
              setMessage("");
            }}
          >
            REGISTER
          </button>
        </div>
        <form onSubmit={submit}>
          {mode === "register" && (
            <div className="mb-3">
              <label className="form-label" htmlFor="auth-name">
                Full name
              </label>
              <input
                id="auth-name"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="mb-3">
            <label className="form-label" htmlFor="auth-email">
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="auth-password">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              minLength={6}
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            className="btn btn-wine w-100 mt-2"
            type="submit"
            disabled={success}
          >
            {mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"} ↗
          </button>
        </form>
        {message && (
          <p className="small mt-3" role="status">
            {message}
          </p>
        )}
        <p className="small text-secondary mt-4">
          Student project. Please don't reuse a real password.
        </p>
        <Link to="/" className="auth-home-link">
          ← Return to Stilora
        </Link>
      </div>
    </main>
  );
}
