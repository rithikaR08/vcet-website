import React, { useState } from "react";
import "./Departments.css";

export interface Department {
  code: string;
  name: string;
  icon: string;
  color: string;
  seats: number;
  year: number;
}

const DEPARTMENTS: Department[] = [
  { code: "CSE",       name: "Computer Science & Engineering",      icon: "💻", color: "#00D4AA", seats: 120, year: 1998 },
  { code: "IT",        name: "Information Technology",              icon: "🌐", color: "#7C5CFC", seats: 60,  year: 2002 },
  { code: "AIDS",      name: "Artificial Intelligence & Data Sci.", icon: "🤖", color: "#FF6B6B", seats: 60,  year: 2021 },
  { code: "ECE",       name: "Electronics & Communication Engg.",   icon: "📡", color: "#FFB830", seats: 120, year: 1998 },
  { code: "EEE",       name: "Electrical & Electronics Engg.",      icon: "⚡", color: "#38BDF8", seats: 60,  year: 1998 },
  { code: "MECH",      name: "Mechanical Engineering",              icon: "⚙️", color: "#FB923C", seats: 120, year: 1998 },
  { code: "BME",       name: "Biomedical Engineering",              icon: "🧬", color: "#34D399", seats: 60,  year: 2010 },
  { code: "CYBER",     name: "Cyber Security",                      icon: "🔐", color: "#F472B6", seats: 60,  year: 2023 },
];

const Departments: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="departments" id="departments" aria-labelledby="dept-heading">
      {/* Watermark text */}
      <div className="departments__bg-text" aria-hidden="true">DEPARTMENTS</div>

      <div className="departments__header">
        <div className="section-tag">🎓 Our Programmes</div>
        <h2 className="departments__title" id="dept-heading">
          <span className="glow-text">8 Departments</span>,<br />
          Infinite Possibilities
        </h2>
        <p className="departments__desc">
          From cutting-edge AI to precision mechanical systems — choose the stream
          that ignites your passion and build a career that matters.
        </p>
      </div>

      <div className="departments__grid" role="list">
        {DEPARTMENTS.map((dept) => {
          const isHovered = hovered === dept.code;
          return (
            <article
              key={dept.code}
              role="listitem"
              className="dept-card"
              aria-label={`${dept.name} department`}
              style={{
                /* CSS custom props for per-card theming */
                ["--dept-accent" as string]: dept.color,
                ["--dept-accent-alpha" as string]: `${dept.color}18`,
                ["--dept-accent-border" as string]: `${dept.color}35`,
                ["--dept-accent-bg" as string]: `${dept.color}10`,
              }}
              onMouseEnter={() => setHovered(dept.code)}
              onMouseLeave={() => setHovered(null)}
              tabIndex={0}
              onFocus={() => setHovered(dept.code)}
              onBlur={() => setHovered(null)}
            >
              {/* Icon */}
              <div className="dept-card__icon-wrap" aria-hidden="true">
                {dept.icon}
              </div>

              {/* Code + Name */}
              <div className="dept-card__code">{dept.code}</div>
              <div className="dept-card__name">{dept.name}</div>

              {/* Footer */}
              <div className="dept-card__footer">
                <div className="dept-card__seats">
                  <strong>{dept.seats}</strong> seats &nbsp;·&nbsp; Est. {dept.year}
                </div>
                <div className="dept-card__arrow" aria-hidden="true">→</div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Departments;
