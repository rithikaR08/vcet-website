import React, { useState } from "react";
import "./Admissions.css";

const STEPS = [
  {
    num: "01",
    title: "Register Online",
    desc: "Fill out the application form at vcet.edu.in or scan the QR code on this page.",
  },
  {
    num: "02",
    title: "Upload Documents",
    desc: "Submit 10th, 12th mark sheets, transfer certificate, and passport photograph.",
  },
  {
    num: "03",
    title: "Counselling & Allotment",
    desc: "Attend TNEA counselling. Merit-based seat allotment through Anna University.",
  },
  {
    num: "04",
    title: "Complete Admission",
    desc: "Report to campus with original documents and pay the first-year fee to confirm.",
  },
];

const DATES = [
  { label: "Application Opens",  value: "April 1, 2025" },
  { label: "Last Date to Apply", value: "June 30, 2025" },
  { label: "Counselling Starts", value: "July 15, 2025" },
  { label: "Classes Begin",      value: "August 5, 2025" },
];

const HIGHLIGHTS = [
  { icon: "🏦", label: "Scholarships\nAvailable" },
  { icon: "🏠", label: "Hostel\nFacility" },
  { icon: "🚌", label: "Transport\nRoutes" },
  { icon: "💼", label: "100%\nPlacement" },
  { icon: "🔬", label: "Modern\nLabs" },
  { icon: "🌐", label: "Wi-Fi\nCampus" },
];

/* ── Inline QR pattern (SVG) ─────────────────── */
const QRPattern: React.FC = () => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    width="100%"
    height="100%"
    style={{ background: "#fff" }}
    aria-hidden="true"
  >
    {/* Top-left finder */}
    <rect x="10" y="10" width="22" height="22" fill="#000" rx="2" />
    <rect x="14" y="14" width="14" height="14" fill="#fff" rx="1" />
    <rect x="17" y="17" width="8"  height="8"  fill="#000" rx="1" />

    {/* Top-right finder */}
    <rect x="68" y="10" width="22" height="22" fill="#000" rx="2" />
    <rect x="72" y="14" width="14" height="14" fill="#fff" rx="1" />
    <rect x="75" y="17" width="8"  height="8"  fill="#000" rx="1" />

    {/* Bottom-left finder */}
    <rect x="10" y="68" width="22" height="22" fill="#000" rx="2" />
    <rect x="14" y="72" width="14" height="14" fill="#fff" rx="1" />
    <rect x="17" y="75" width="8"  height="8"  fill="#000" rx="1" />

    {/* Timing + data modules (simplified but believable) */}
    {[36, 40, 44, 48, 52, 56, 60].map((x, i) =>
      i % 2 === 0 ? <rect key={x} x={x} y="10" width="4" height="4" fill="#000" /> : null
    )}
    {[36, 40, 44, 48, 52, 56, 60].map((y, i) =>
      i % 2 === 0 ? <rect key={y} x="10" y={y} width="4" height="4" fill="#000" /> : null
    )}

    {/* Data zone random-ish modules */}
    {[
      [36,36],[40,36],[48,36],[56,36],[60,36],
      [36,40],[44,40],[52,40],[60,40],
      [36,44],[40,44],[44,44],[52,44],[56,44],[60,44],
      [36,48],[48,48],[60,48],
      [36,52],[40,52],[44,52],[48,52],[60,52],
      [40,56],[48,56],[52,56],[56,56],
      [36,60],[44,60],[52,60],[60,60],
      [68,36],[72,36],[76,36],[80,36],
      [68,40],[76,40],[80,40],
      [68,44],[72,44],[76,44],
      [68,48],[72,48],[80,48],
      [68,52],[76,52],[80,52],
      [36,68],[40,68],[48,68],[52,68],[56,68],[60,68],
      [36,72],[44,72],[52,72],[60,72],
      [36,76],[40,76],[48,76],[60,76],
      [36,80],[44,80],[52,80],[56,80],[60,80],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width="4" height="4" fill="#000" />
    ))}

    {/* Center VCET logo hint */}
    <rect x="44" y="44" width="12" height="12" fill="#00D4AA" rx="2" />
    <text x="50" y="53" textAnchor="middle" fontSize="7" fontWeight="800" fontFamily="sans-serif" fill="#fff">V</text>
  </svg>
);

const Admissions: React.FC = () => {
  const [scanned, setScanned] = useState(false);

  return (
    <section className="admissions" id="admissions" aria-labelledby="adm-heading">
      {/* Background circles */}
      <div className="admissions__bg-circle admissions__bg-circle--1" aria-hidden="true" />
      <div className="admissions__bg-circle admissions__bg-circle--2" aria-hidden="true" />

      <div className="admissions__grid">
        {/* ── Left ───────────────── */}
        <div className="admissions__left">
          <div className="section-tag">📋 Admissions 2025–26</div>
          <h2 className="admissions__title" id="adm-heading">
            Your Journey<br />
            Starts <span className="glow-text">Here</span>
          </h2>
          <p className="admissions__lead">
            TNEA-based admissions through Anna University counselling.
            Merit-based seat allotment — no donation, no capitation fee.
          </p>

          {/* Steps */}
          <div className="admissions__steps" role="list">
            {STEPS.map((step) => (
              <div key={step.num} className="admissions__step" role="listitem">
                <div className="admissions__step-num" aria-hidden="true">{step.num}</div>
                <div className="admissions__step-body">
                  <div className="admissions__step-title">{step.title}</div>
                  <div className="admissions__step-desc">{step.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Important dates */}
          <div className="admissions__dates" role="list" aria-label="Important dates">
            {DATES.map((d) => (
              <div key={d.label} className="admissions__date-card" role="listitem">
                <div className="admissions__date-label">{d.label}</div>
                <div className="admissions__date-value">{d.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right ──────────────── */}
        <div className="admissions__qr-panel">
          {/* QR Card */}
          <div className="qr-card">
            <div className="qr-card__glow" aria-hidden="true" />
            <div className="qr-card__label">📲 Scan to Apply Instantly</div>

            {/* QR Frame */}
            <div
              className="qr-frame"
              role="button"
              tabIndex={0}
              aria-label="QR code — scan to open VCET admissions portal"
              onClick={() => setScanned(true)}
              onKeyDown={(e) => e.key === "Enter" && setScanned(true)}
            >
              <div className="qr-frame__border" />
              <div className="qr-frame__corner qr-frame__corner--tl" />
              <div className="qr-frame__corner qr-frame__corner--tr" />
              <div className="qr-frame__corner qr-frame__corner--bl" />
              <div className="qr-frame__corner qr-frame__corner--br" />
              <div className="qr-frame__scan" aria-hidden="true" />
              <div className="qr-frame__svg">
                <QRPattern />
              </div>
            </div>

            {scanned && (
              <div
                style={{
                  background: "rgba(0,212,170,0.1)",
                  border: "1px solid rgba(0,212,170,0.3)",
                  borderRadius: 10,
                  padding: "10px 16px",
                  fontSize: "0.8rem",
                  color: "var(--accent-teal)",
                  marginBottom: 12,
                  animation: "fadeUp 0.3s ease both",
                }}
                role="status"
              >
                ✅ Redirecting to admissions portal…
              </div>
            )}

            <div className="qr-card__title">Apply to VCET</div>
            <p className="qr-card__sub">
              Scan the QR code with your phone camera to open the
              admissions portal — no app required.
            </p>
            <div className="qr-card__url" aria-label="Website URL">
              🌐 vcet.edu.in/admissions
            </div>
          </div>

          {/* Highlights grid */}
          <div
            className="admissions__highlights"
            role="list"
            aria-label="Campus highlights"
          >
            {HIGHLIGHTS.map((h) => (
              <div key={h.label} className="admissions__highlight" role="listitem">
                <span className="admissions__highlight-icon" aria-hidden="true">
                  {h.icon}
                </span>
                <span className="admissions__highlight-label">
                  {h.label.split("\n").map((line, i) => (
                    <span key={i} style={{ display: "block" }}>{line}</span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;
