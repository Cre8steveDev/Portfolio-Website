import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const navigationLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about-us" },
  { label: "Projects", to: "/projects" },
  { label: "Blogs", to: "/blogs" },
  { label: "Testimonials", to: "/testimonials" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-bar">
        <NavLink className="header-brand" to="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            C
          </span>
          <span className="brand-name">Cre8steve.</span>
        </NavLink>

        <nav
          id="header-navigation"
          className={`header-navigation${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigationLinks.map(({ label, to, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `navigation-link${isActive ? " is-active" : ""}`
              }
              onClick={closeMenu}
            >
              {label}
            </NavLink>
          ))}
          <Link
            className="contact-link mobile-contact-link"
            href="/#contact"
            onClick={closeMenu}
          >
            Contact Me
          </Link>
        </nav>

        <a className="contact-link desktop-contact-link" href="/#contact">
          Contact Me
        </a>

        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

export default Header;
