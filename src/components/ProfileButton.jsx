import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function readSession() {
  try {
    return JSON.parse(localStorage.getItem("stilora-demo-session") || "null");
  } catch {
    return null;
  }
}

export default function ProfileButton() {
  const [session, setSession] = useState(readSession);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setSession(readSession());
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onStorage = () => setSession(readSession());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target))
        setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function logout() {
  localStorage.removeItem("stilora-demo-session");
  localStorage.removeItem("stilora-bag");
  localStorage.removeItem("stilora-favorites");
  window.dispatchEvent(new Event("stilora-bag-updated"));
  window.dispatchEvent(new Event("stilora-favorites-updated"));
  setSession(null);
  setOpen(false);
  navigate("/");
}

  if (!session) {
    return (
      <Link
        to="/login"
        className="header-icon-link"
        aria-label="Login or register"
      >
        <i className="bi bi-person" />
      </Link>
    );
  }

  const initial = (session.email || session.name || "?")
    .charAt(0)
    .toUpperCase();

  return (
    <div className="profile-wrap" ref={wrapRef}>
      <button
        type="button"
        className="profile-avatar"
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        aria-expanded={open}
      >
        {initial}
      </button>
      {open && (
        <div className="profile-menu" role="menu">
          <div className="profile-menu-name">{session.name}</div>
          <div className="profile-menu-email">{session.email}</div>
          <button
            type="button"
            className="profile-menu-logout"
            onClick={logout}
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
