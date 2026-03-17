import React, { useState, useEffect } from "react";
import "./Navbar.css";

const NAV_LINKS = ["Home", "Departments", "Admissions", "Facilities", "About", "Contact"] as const;
type NavLink = (typeof NAV_LINKS)[number];

const NOTICES = [
  "🎓 Admissions Open 2025–26 — Apply Now!",
  "📢 Autonomous Institution Affiliated to Anna University",
  "🏆 Top Ranked Engineering College in Erode District",
  "📅 Last Date for Application: 30th June 2025",
  "🌟 100% Placement Assistance | 300+ Recruiting Companies",
];

const Navbar: React.FC = () => {
  const [active, setActive] = useState<NavLink>("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [noticeIdx, setNoticeIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setNoticeIdx((p) => (p + 1) % NOTICES.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      {/* Gradient topbar */}
      <div className="navbar__topbar">
        🎓 Admissions Open 2025–26 &nbsp;|&nbsp; Autonomous Institution &nbsp;|&nbsp; Affiliated to Anna University
      </div>

      {/* Main bar */}
      <div className="navbar__inner">
        {/* Logo */}
        <a className="navbar__logo" href="#home" aria-label="VCET Home">
          <div className="navbar__logo-icon" aria-hidden="true">V</div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">VCET</span>
            <span className="navbar__logo-sub">Thindal · Erode – 638 012</span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <span
                  role="button"
                  tabIndex={0}
                  className={`navbar__link${active === link ? " navbar__link--active" : ""}`}
                  onClick={() => setActive(link)}
                  onKeyDown={(e) => e.key === "Enter" && setActive(link)}
                >
                  {link}
                </span>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <button className="navbar__cta" type="button">
          Apply Now →
        </button>

        {/* Hamburger */}
        <button
          className="navbar__hamburger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((p) => !p)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      <nav
        className={`navbar__mobile-menu${menuOpen ? " open" : ""}`}
        aria-label="Mobile navigation"
      >
        {NAV_LINKS.map((link) => (
          <span
            key={link}
            role="button"
            tabIndex={0}
            className="navbar__mobile-link"
            onClick={() => { setActive(link); setMenuOpen(false); }}
            onKeyDown={(e) => { if (e.key === "Enter") { setActive(link); setMenuOpen(false); } }}
          >
            {link}
          </span>
        ))}
        <button className="navbar__cta" type="button" style={{ width: "fit-content" }}>
          Apply Now →
        </button>
      </nav>

      {/* Notice ticker */}
      <div className="navbar__notice" role="marquee" aria-live="polite">
        <span className="navbar__notice-badge">LIVE</span>
        <div className="navbar__notice-track">
          <span className="navbar__notice-text" key={noticeIdx}>
            {NOTICES.join("  ·  ")}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
