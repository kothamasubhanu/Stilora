import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProfileButton from "./ProfileButton.jsx";

function count(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    return list.reduce((sum, item) => sum + (item.quantity || 1), 0);
  } catch {
    return 0;
  }
}

export default function SiteHeader() {
  const [, refresh] = useState(0);
  useEffect(() => {
    const update = () => refresh((n) => n + 1);
    const events = ["stilora-bag-updated", "stilora-favorites-updated", "storage"];
    events.forEach((e) => window.addEventListener(e, update));
    return () => events.forEach((e) => window.removeEventListener(e, update));
  }, []);

  return (
    <nav className="navbar stilora-nav sticky-top">
      <div className="container d-flex flex-wrap gap-3">
        <Link className="navbar-brand stilora-logo" to="/">
          stilora<span>.</span>
        </Link>

        <div className="d-flex flex-wrap align-items-center gap-4 ms-auto">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/shop">Shop All</Link>
          <Link className="nav-link" to="/outfit-combinations">Outfit Combos</Link>
          <Link className="nav-link" to="/outfit-studio">Outfit Studio</Link>

          <div className="d-flex align-items-center gap-3 stilora-header-actions">
            <Link className="header-icon-link saved-link" to="/favorites" aria-label="Favourites">
              <i className="bi bi-heart" />
              <span>{count("stilora-favorites")}</span>
            </Link>
            <ProfileButton />
            <Link className="header-icon-link saved-link" to="/bag" aria-label="Shopping bag">
              <i className="bi bi-bag" />
              <span>{count("stilora-bag")}</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
