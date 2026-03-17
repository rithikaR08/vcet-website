import React from "react";
import "./Footer.css";

const QUICK_LINKS = [
  "About VCET", "Departments", "Admissions", "Placements",
  "Research", "Facilities", "Alumni", "Gallery",
];

const RESOURCES = [
  "Academic Calendar", "Exam Timetable", "Results Portal",
  "E-Learning (LMS)", "Library", "Anti-Ragging Cell",
];

const SOCIALS = [
  { icon: "𝕏", label: "Twitter / X" },
  { icon: "in", label: "LinkedIn" },
  { icon: "f",  label: "Facebook" },
  { icon: "▶",  label: "YouTube" },
  { icon: "📸", label: "Instagram" },
];

const ACCREDS = [
  "NBA Accredited",
  "NAAC A+",
  "ISO 9001:2015",
  "Anna University",
  "AICTE Approved",
  "NIRF Ranked",
];

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer__grid">

        {/* ── Brand ─────────────── */}
        <div className="footer__brand">
          <div className="footer__logo" aria-label="VCET logo">
            <div className="footer__logo-icon" aria-hidden="true">V</div>
            <div>
              <div className="footer__logo-name">
                Velalar College of Engineering &amp; Technology
              </div>
              <div className="footer__logo-sub">Thindal · Erode – 638 012</div>
            </div>
          </div>

          <p className="footer__about">
            An Autonomous institution affiliated to Anna University, Chennai.
            Committed to quality technical education and holistic student development
            since 1998.
          </p>

          {/* Contact */}
          <div style={{ marginBottom: 20 }}>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📍</span>
              <span className="footer__contact-text">
                SF No. 171, Thindal, Erode – 638 012, Tamil Nadu, India
              </span>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📞</span>
              <span className="footer__contact-text">+91 424 220 5000</span>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">✉️</span>
              <span className="footer__contact-text">principal@vcet.edu.in</span>
            </div>
          </div>

          {/* Socials */}
          <div className="footer__socials" role="list" aria-label="Social media links">
            {SOCIALS.map((s) => (
              <button
                key={s.label}
                className="footer__social"
                aria-label={s.label}
                type="button"
                role="listitem"
              >
                {s.icon}
              </button>
            ))}
          </div>
        </div>

        {/* ── Quick Links ─────────── */}
        <div>
          <h3 className="footer__col-title">Quick Links</h3>
          <ul className="footer__links" role="list">
            {QUICK_LINKS.map((link) => (
              <li key={link}>
                <span role="button" tabIndex={0} className="footer__link">{link}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Resources ───────────── */}
        <div>
          <h3 className="footer__col-title">Resources</h3>
          <ul className="footer__links" role="list">
            {RESOURCES.map((r) => (
              <li key={r}>
                <span role="button" tabIndex={0} className="footer__link">{r}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Departments ─────────── */}
        <div>
          <h3 className="footer__col-title">Departments</h3>
          <ul className="footer__links" role="list">
            {["CSE", "IT", "AI & Data Science", "ECE", "EEE", "Mechanical", "Biomedical", "Cyber Security"].map((d) => (
              <li key={d}>
                <span role="button" tabIndex={0} className="footer__link">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Accreditations bar */}
      <div className="footer__accred" role="list" aria-label="Accreditations">
        <span className="footer__accred-label">Accredited by</span>
        {ACCREDS.map((a) => (
          <span key={a} className="footer__accred-badge" role="listitem">{a}</span>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <p className="footer__copy">
          © {year}{" "}
          <a href="#home">Velalar College of Engineering &amp; Technology</a>.
          All rights reserved.
        </p>
        <nav className="footer__bottom-links" aria-label="Footer legal links">
          {["Privacy Policy", "Terms of Use", "Sitemap", "RTI"].map((l) => (
            <span key={l} role="button" tabIndex={0} className="footer__bottom-link">{l}</span>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
