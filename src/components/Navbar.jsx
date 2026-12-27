
import React from "react";
import { useState } from "react";

const links = [
  { label: "Signup", href: "https://zerodha.com/open-account/" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#education" },
  { label: "Pricing", href: "#pricing" },
  { label: "Support", href: "#footer" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Zerodha home">
          <span className="brand-mark" aria-hidden="true">◢</span>
          <span>ZERODHA</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
