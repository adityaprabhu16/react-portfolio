import "./NavbarStyles.css";

import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import site from "../data/site";

const links = [
  { to: "/", label: "home", end: true },
  { to: "/project", label: "projects" },
  { to: "/certifications", label: "certifications" },
  { to: "/about", label: "about" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={`panel nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <Link to="/" className="nav-brand" aria-label={`${site.name}, home`}>
        <span className="nav-mark mono">{site.initials}</span>
        <span className="nav-name">{site.name}</span>
      </Link>

      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="mono">{open ? "close" : "menu"}</span>
        <span className="nav-burger" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>

      <nav id="nav-menu" className="nav-menu" aria-label="Main">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className="nav-link">
            {l.label}
          </NavLink>
        ))}
        <NavLink to="/contact" className="btn small nav-cta">
          contact
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
