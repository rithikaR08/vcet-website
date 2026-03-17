import React from "react";
import "./Hero.css";

const STATS = [
  { value: "25+", label: "Years of\nExcellence" },
  { value: "5K+", label: "Students\nEnrolled" },
  { value: "200+", label: "Expert\nFaculty" },
  { value: "300+", label: "Placement\nPartners" },
];

const BADGES = [
  "NBA Accredited",
  "NAAC A+",
  "ISO 9001:2015",
  "Anna University",
];

const Hero: React.FC = () => {
  return (
    <section className="hero grid-bg" id="home" aria-labelledby="hero-heading">
      {/* Ambient orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      <div className="hero__grid">
        {/* ── Left ────────────────── */}
        <div className="hero__left">
          {/* Eyebrow */}
          <div className="hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            <span className="hero__eyebrow-text">Est. 1998 · Thindal, Erode</span>
          </div>

          {/* Heading */}
          <h1 className="hero__title" id="hero-heading">
            <span className="hero__title-line">
              <span className="glow-text">Shape</span> Your
            </span>
            <span className="hero__title-line">Engineering</span>
            <span className="hero__title-line">Future Here.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero__subtitle">
            Velalar College of Engineering &amp; Technology — an Autonomous institution
            empowering 5,000+ students across 8 world-class engineering disciplines,
            with 100% placement assistance.
          </p>

          {/* CTAs */}
          <div className="hero__actions">
            <button className="btn btn--primary" type="button">
              Apply for 2025–26 →
            </button>
            <button className="btn btn--outline" type="button">
              🎥 Virtual Tour
            </button>
          </div>

          {/* Trust badges */}
          <div className="hero__badges" role="list" aria-label="Accreditations">
            {BADGES.map((b) => (
              <div key={b} className="hero__badge" role="listitem">
                <span className="hero__badge-dot" aria-hidden="true" />
                {b}
              </div>
            ))}
          </div>
        </div>

        {/* ── Right ───────────────── */}
        <div className="hero__right">
          {/* Campus visual card */}
          <div className="hero__visual-card" aria-label="Campus preview">
            {/* Window chrome */}
            <div className="hero__visual-header" aria-hidden="true">
              <div className="hero__visual-dot" style={{ background: "#FF5F57" }} />
              <div className="hero__visual-dot" style={{ background: "#FEBC2E" }} />
              <div className="hero__visual-dot" style={{ background: "#28C840" }} />
              <span className="hero__campus-label">VCET Campus · Thindal</span>
            </div>

            {/* Campus illustration placeholder */}
            <div className="hero__campus-placeholder" role="img" aria-label="VCET Campus Illustration">
              <div className="hero__campus-icon">🏛️</div>
              <div className="hero__campus-name">Velalar College</div>
              <div className="hero__campus-sub">Thindal, Erode – 638 012, Tamil Nadu</div>

              {/* Decorative floating chips */}
              <FloatingChip style={{ top: "12%", right: "8%", animationDelay: "0s" }} color="var(--accent-teal)">
                CSE
              </FloatingChip>
              <FloatingChip style={{ top: "55%", left: "6%", animationDelay: "0.8s" }} color="var(--accent-violet)">
                AI&amp;DS
              </FloatingChip>
              <FloatingChip style={{ bottom: "14%", right: "12%", animationDelay: "1.4s" }} color="var(--accent-coral)">
                ECE
              </FloatingChip>
            </div>
          </div>

          {/* Stats row */}
          <div className="hero__stats-row" role="list" aria-label="Quick stats">
            {STATS.map((s) => (
              <div key={s.value} className="hero__stat" role="listitem">
                <div className="hero__stat-value">{s.value}</div>
                <div className="hero__stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Small helper ─────────────────────────── */
interface FloatingChipProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  color: string;
}

const FloatingChip: React.FC<FloatingChipProps> = ({ children, style, color }) => (
  <div
    aria-hidden="true"
    style={{
      position: "absolute",
      background: "rgba(6,11,24,0.8)",
      border: `1px solid ${color}40`,
      borderRadius: 999,
      padding: "4px 12px",
      fontSize: "0.68rem",
      fontWeight: 700,
      fontFamily: "var(--font-display)",
      color: color,
      letterSpacing: "0.08em",
      animation: "float 4s ease-in-out infinite",
      zIndex: 2,
      ...style,
    }}
  >
    {children}
  </div>
);

export default Hero;
