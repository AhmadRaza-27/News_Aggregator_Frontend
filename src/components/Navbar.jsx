import { NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <NavLink to="/" className="masthead-brand" onClick={closeMenu}>
          AHR<span> NEWS</span>
        </NavLink>

        <span className="masthead-date">{today}</span>

        <nav className={`nav-links${menuOpen ? " nav-open" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/search" onClick={closeMenu}>Search</NavLink>
          <NavLink to="/preferences" onClick={closeMenu}>Topics</NavLink>
          <NavLink to="/saved" onClick={closeMenu}>Saved</NavLink>
        </nav>

        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className={`hamburger-icon${menuOpen ? " open" : ""}`}>
            <span /><span /><span />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="nav-mobile-overlay" onClick={closeMenu} aria-hidden="true" />
      )}
    </header>
  );
}

export default Navbar;
