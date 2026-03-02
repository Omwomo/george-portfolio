import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Experience", "Skills", "Contact"];

const EXPERIENCE = [
  {
    role: "Nuclear Systems Engineer",
    org: "Tennessee Valley Authority (TVA)",
    location: "Chattanooga, TN",
    period: "Sept 2010 – Sept 2024",
    duration: "14 years",
    highlights: [
      "Conducted reactor systems analysis supporting operation of pressurized water reactors (PWR).",
      "Computed neutron behavior, heat transfer, and transient modeling using MATLAB and engineering simulation tools.",
      "Led nuclear safety appraisals, performance reviews, and engineering change surveys.",
      "Supported radiation dose measurements and shielding assessments per NRC requirements.",
      "Collaborated across mechanical, electrical, and operations teams for safe plant operation and long-term asset management.",
    ],
  },
  {
    role: "Nuclear Engineering Research Engineer",
    org: "Oak Ridge Associated Universities (ORAU)",
    location: "Oak Ridge, TN",
    period: "Nov 2004 – Jul 2010",
    duration: "6 years",
    highlights: [
      "Applied research in nuclear systems modeling and engineering analysis.",
      "Performed reactor physics and radiation transport calculations for research and training programs.",
      "Developed computational tools to model nuclear system behavior against experimental data.",
      "Authored technical reports and DOE research documentation.",
      "Collaborated with national laboratory personnel and university researchers on nuclear engineering projects.",
    ],
  },
  {
    role: "Junior Nuclear Engineer",
    org: "EnergySolutions, Inc.",
    location: "Oak Ridge, TN",
    period: "Sept 2002 – Oct 2004",
    duration: "2 years",
    highlights: [
      "Supported radiation safety and nuclear power plant decommissioning programs.",
      "Assisted in radiological surveillance, dose calculations, and regulatory compliance.",
      "Applied engineering principles to radioactive waste handling and environmental remediation planning.",
      "Gained foundational experience in nuclear regulations, safety measures, and NRC compliance.",
    ],
  },
];

const SKILLS = [
  // Nuclear Core
  { name: "Reactor Physics", level: 97, category: "Nuclear Engineering" },
  { name: "Thermal-Hydraulics", level: 95, category: "Nuclear Engineering" },
  { name: "Nuclear Safety Analysis", level: 96, category: "Nuclear Engineering" },
  { name: "Radiation Protection", level: 93, category: "Nuclear Engineering" },
  { name: "Fuel Cycle Fundamentals", level: 90, category: "Nuclear Engineering" },
  { name: "PWR Systems Analysis", level: 95, category: "Nuclear Engineering" },
  // Simulation & Tools
  { name: "MATLAB", level: 92, category: "Simulation & Tools" },
  { name: "MCNP (Radiation Transport)", level: 90, category: "Simulation & Tools" },
  { name: "ANSYS", level: 85, category: "Simulation & Tools" },
  { name: "Numerical Simulation Design", level: 88, category: "Simulation & Tools" },
  // Programming
  { name: "Python", level: 82, category: "Programming" },
  { name: "C++", level: 78, category: "Programming" },
  { name: "Statistical Methods & Scientific Computing", level: 84, category: "Programming" },
  // Regulatory & Professional
  { name: "NRC Regulatory Compliance", level: 96, category: "Regulatory" },
  { name: "Technical Documentation & Reporting", level: 93, category: "Regulatory" },
  { name: "Cross-disciplinary Collaboration", level: 91, category: "Regulatory" },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0, y = 28 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : `translateY(${y}px)`,
      transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

function SkillBar({ skill, delay }) {
  const [ref, inView] = useInView();
  const colors = {
    "Nuclear Engineering": "#4ade80",
    "Simulation & Tools": "#34d399",
    "Programming": "#6ee7b7",
    "Regulatory": "#a7f3d0",
  };
  const color = colors[skill.category] || "#4ade80";
  return (
    <div ref={ref} style={{ marginBottom: "1.15rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-primary)" }}>
          {skill.name}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", height: "3px", borderRadius: "1px", overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: inView ? `${skill.level}%` : "0%",
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          transition: `width 1.4s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
          boxShadow: `0 0 8px ${color}44`,
        }} />
      </div>
    </div>
  );
}

// Hexagonal grid background SVG pattern
function HexBackground() {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden",
    }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hex" x="0" y="0" width="56" height="97" patternUnits="userSpaceOnUse">
            <polygon
              points="28,2 54,16 54,46 28,60 2,46 2,16"
              fill="none" stroke="rgba(74,222,128,0.04)" strokeWidth="1"
            />
            <polygon
              points="28,50 54,64 54,94 28,108 2,94 2,64"
              fill="none" stroke="rgba(74,222,128,0.04)" strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openExp, setOpenExp] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      NAV_LINKS.forEach((l) => {
        const sec = document.getElementById(l.toLowerCase());
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        if (r.top <= 110 && r.bottom >= 110) setActiveSection(l);
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  };

  const catColors = {
    "Nuclear Engineering": "#4ade80",
    "Simulation & Tools": "#34d399",
    "Programming": "#6ee7b7",
    "Regulatory": "#a7f3d0",
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=IBM+Plex+Mono:wght@300;400;500&family=IBM+Plex+Sans:wght@300;400;500&display=swap');

        :root {
          --bg:          #080e0a;
          --bg-2:        #0b1210;
          --surface:     #111a14;
          --surface-2:   #182118;
          --accent:      #4ade80;
          --accent-2:    #34d399;
          --accent-dim:  rgba(74,222,128,0.12);
          --text-primary:   #e8f0ea;
          --text-secondary: #6b8a72;
          --border:         rgba(74,222,128,0.1);
          --font-display: 'Cormorant Garamond', Georgia, serif;
          --font-mono:    'IBM Plex Mono', monospace;
          --font-body:    'IBM Plex Sans', sans-serif;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          background: var(--bg);
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.75;
          overflow-x: hidden;
        }
        ::selection { background: var(--accent); color: #000; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: rgba(74,222,128,0.4); }

        /* NAV */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.4rem 3.5rem;
          background: rgba(8,14,10,0.88);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }
        .nav-wordmark {
          display: flex; flex-direction: column; gap: 1px;
        }
        .nav-name {
          font-family: var(--font-display);
          font-size: 1.25rem; font-weight: 600;
          color: var(--text-primary); letter-spacing: 0.02em; line-height: 1;
        }
        .nav-title {
          font-family: var(--font-mono); font-size: 0.62rem;
          color: var(--accent); letter-spacing: 0.18em; text-transform: uppercase;
        }
        .nav-links { display: flex; gap: 2.5rem; list-style: none; }
        .nav-links button {
          background: none; border: none; cursor: pointer;
          font-family: var(--font-mono); font-size: 0.75rem;
          letter-spacing: 0.1em; color: var(--text-secondary);
          transition: color 0.2s; text-transform: uppercase; padding: 0;
        }
        .nav-links button:hover, .nav-links button.active { color: var(--accent); }

        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          cursor: pointer; background: none; border: none;
        }
        .hamburger span { display: block; width: 22px; height: 1px; background: var(--accent); transition: all 0.3s; }
        .mobile-menu {
          display: none; position: fixed; top: 72px; left: 0; right: 0;
          background: rgba(8,14,10,0.98); border-bottom: 1px solid var(--border);
          flex-direction: column; z-index: 199; padding: 0.75rem 0;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu button {
          background: none; border: none; cursor: pointer;
          font-family: var(--font-mono); font-size: 0.85rem; letter-spacing: 0.1em;
          color: var(--text-secondary); padding: 1rem 2rem; text-align: left;
          text-transform: uppercase; transition: color 0.2s;
        }
        .mobile-menu button:hover { color: var(--accent); }

        /* HERO */
        #home {
          min-height: 100vh; position: relative;
          display: flex; align-items: center; overflow: hidden;
        }
        .hero-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 10rem 3.5rem 6rem;
          width: 100%; position: relative; z-index: 1;
        }
        .hero-kicker {
          display: flex; align-items: center; gap: 1rem;
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.22em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 2rem;
        }
        .hero-kicker::before, .hero-kicker::after {
          content: ''; display: block; height: 1px;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          flex: 1; max-width: 60px;
        }
        h1.hero-name {
          font-family: var(--font-display);
          font-size: clamp(3.5rem, 7vw, 7rem);
          font-weight: 300; line-height: 1.0;
          color: var(--text-primary); margin-bottom: 1.25rem;
          letter-spacing: -0.01em;
        }
        h1.hero-name strong {
          font-weight: 600;
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-tagline {
          font-family: var(--font-display); font-style: italic;
          font-size: clamp(1.1rem, 2.2vw, 1.5rem); font-weight: 300;
          color: var(--text-secondary); margin-bottom: 2.5rem;
          max-width: 680px; line-height: 1.6;
        }
        .hero-meta {
          display: flex; flex-wrap: wrap; gap: 2rem;
          margin-bottom: 3rem;
        }
        .meta-item {
          display: flex; align-items: center; gap: 0.6rem;
        }
        .meta-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: var(--accent); flex-shrink: 0;
          box-shadow: 0 0 6px var(--accent);
        }
        .meta-text {
          font-family: var(--font-mono); font-size: 0.75rem;
          letter-spacing: 0.08em; color: var(--text-secondary);
        }
        .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }

        .btn-primary {
          font-family: var(--font-mono); font-size: 0.75rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.85rem 2rem; background: var(--accent);
          color: #000; border: none; cursor: pointer; font-weight: 500;
          transition: all 0.25s;
        }
        .btn-primary:hover { background: var(--accent-2); transform: translateY(-2px); box-shadow: 0 10px 28px rgba(74,222,128,0.3); }
        .btn-ghost {
          font-family: var(--font-mono); font-size: 0.75rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.85rem 2rem; background: transparent;
          color: var(--accent); border: 1px solid rgba(74,222,128,0.35);
          cursor: pointer; transition: all 0.25s;
        }
        .btn-ghost:hover { background: var(--accent-dim); border-color: var(--accent); }

        /* Large decorative number */
        .hero-decore {
          position: absolute; right: 3rem; top: 50%;
          transform: translateY(-50%);
          font-family: var(--font-display); font-size: 18vw;
          font-weight: 600; color: transparent;
          -webkit-text-stroke: 1px rgba(74,222,128,0.06);
          line-height: 1; pointer-events: none; user-select: none;
          letter-spacing: -0.05em;
        }

        /* SECTION COMMONS */
        .section-wrap { max-width: 1200px; margin: 0 auto; padding: 7rem 3.5rem; }
        .s-header { margin-bottom: 4rem; }
        .s-eyebrow {
          font-family: var(--font-mono); font-size: 0.68rem;
          letter-spacing: 0.22em; color: var(--accent);
          text-transform: uppercase; margin-bottom: 0.6rem;
          display: flex; align-items: center; gap: 0.75rem;
        }
        .s-eyebrow::after {
          content: ''; flex: 1; max-width: 40px; height: 1px;
          background: linear-gradient(90deg, var(--accent), transparent);
        }
        .s-title {
          font-family: var(--font-display);
          font-size: clamp(2.2rem, 4vw, 3.2rem);
          font-weight: 300; color: var(--text-primary); line-height: 1.1;
        }
        .s-title em { font-style: italic; color: var(--accent); font-weight: 300; }
        .s-rule { width: 40px; height: 1px; background: var(--accent); margin-top: 1.2rem; opacity: 0.5; }

        /* ABOUT */
        #about { background: var(--bg-2); position: relative; z-index: 1; }
        .about-grid {
          display: grid; grid-template-columns: 1fr 1.15fr;
          gap: 5rem; align-items: start;
        }
        .photo-wrap {
          position: relative; aspect-ratio: 3/4; max-height: 500px;
        }
        /* Decorative corner brackets */
        .photo-wrap::before {
          content: '';
          position: absolute; top: -10px; left: -10px;
          width: 50px; height: 50px;
          border-top: 1px solid var(--accent);
          border-left: 1px solid var(--accent);
          pointer-events: none; z-index: 2;
        }
        .photo-wrap::after {
          content: '';
          position: absolute; bottom: -10px; right: -10px;
          width: 50px; height: 50px;
          border-bottom: 1px solid rgba(74,222,128,0.4);
          border-right: 1px solid rgba(74,222,128,0.4);
          pointer-events: none; z-index: 2;
        }
        .photo-box {
          width: 100%; height: 100%; border: 1px solid var(--border);
          overflow: hidden; position: relative;
        }
        .photo-box img { width:100%; height:100%; object-fit:cover; filter: brightness(0.85) contrast(1.08) saturate(0.9); }
        .photo-ph {
          width:100%; height:100%; background: var(--surface);
          display:flex; flex-direction:column; align-items:center;
          justify-content:center; gap:0.75rem; color:var(--text-secondary);
          font-family:var(--font-mono); font-size:0.72rem; letter-spacing:0.1em;
        }
        .photo-ph span:first-child { font-size:2.5rem; opacity:0.25; }

        .about-right p {
          color: var(--text-secondary); font-weight: 300;
          font-size: 1.05rem; line-height: 1.85; margin-bottom: 1.4rem;
        }
        .about-right p strong { color: var(--text-primary); font-weight: 500; }
        .about-right p em { color: var(--accent); font-style: normal; }

        /* Education cards */
        .edu-cards { display: flex; flex-direction: column; gap: 1rem; margin-top: 2rem; }
        .edu-card {
          padding: 1.2rem 1.5rem;
          border: 1px solid var(--border);
          background: var(--surface);
          position: relative; overflow: hidden;
        }
        .edu-card::before {
          content: ''; position: absolute;
          left: 0; top: 0; bottom: 0; width: 2px;
          background: linear-gradient(180deg, var(--accent), transparent);
        }
        .edu-degree {
          font-family: var(--font-display); font-size: 1rem;
          font-weight: 600; color: var(--text-primary); margin-bottom: 0.2rem;
        }
        .edu-school {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.08em; color: var(--accent); margin-bottom: 0.15rem;
        }
        .edu-period {
          font-family: var(--font-mono); font-size: 0.68rem;
          color: var(--text-secondary); letter-spacing: 0.06em;
        }

        /* EXPERIENCE */
        #experience { background: var(--bg); position: relative; z-index: 1; }
        .exp-list { display: flex; flex-direction: column; gap: 1rem; }
        .exp-card {
          border: 1px solid var(--border);
          background: var(--surface);
          overflow: hidden;
          transition: border-color 0.25s;
        }
        .exp-card.open { border-color: rgba(74,222,128,0.3); }
        .exp-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.5rem 2rem; cursor: pointer; gap: 1rem;
          transition: background 0.2s;
        }
        .exp-header:hover { background: rgba(74,222,128,0.03); }
        .exp-header-left { display: flex; flex-direction: column; gap: 0.3rem; }
        .exp-role {
          font-family: var(--font-display); font-size: 1.15rem;
          font-weight: 600; color: var(--text-primary); line-height: 1.2;
        }
        .exp-org {
          font-family: var(--font-mono); font-size: 0.72rem;
          letter-spacing: 0.1em; color: var(--accent); text-transform: uppercase;
        }
        .exp-header-right { display: flex; flex-direction: column; align-items: flex-end; gap: 0.3rem; flex-shrink: 0; }
        .exp-period {
          font-family: var(--font-mono); font-size: 0.7rem;
          color: var(--text-secondary); letter-spacing: 0.06em; white-space: nowrap;
        }
        .exp-duration {
          font-family: var(--font-mono); font-size: 0.68rem;
          color: var(--accent); background: var(--accent-dim);
          padding: 0.2rem 0.6rem; border-radius: 1px;
        }
        .exp-chevron {
          width: 24px; height: 24px; display: flex; align-items: center;
          justify-content: center; color: var(--text-secondary);
          transition: transform 0.3s, color 0.2s; font-size: 0.75rem; flex-shrink: 0;
        }
        .exp-card.open .exp-chevron { transform: rotate(180deg); color: var(--accent); }
        .exp-body {
          max-height: 0; overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1);
          border-top: 1px solid transparent;
        }
        .exp-card.open .exp-body {
          max-height: 500px;
          border-top-color: var(--border);
        }
        .exp-body-inner { padding: 1.5rem 2rem 2rem; }
        .exp-body-inner ul { list-style: none; display: flex; flex-direction: column; gap: 0.7rem; }
        .exp-body-inner li {
          display: flex; gap: 0.75rem;
          font-size: 0.97rem; color: var(--text-secondary); font-weight: 300; line-height: 1.7;
        }
        .exp-body-inner li::before {
          content: '→'; color: var(--accent); font-family: var(--font-mono);
          font-size: 0.75rem; flex-shrink: 0; margin-top: 3px;
        }
        .exp-loc {
          font-family: var(--font-mono); font-size: 0.68rem;
          color: var(--text-secondary); letter-spacing: 0.06em; margin-bottom: 1rem;
          display: flex; align-items: center; gap: 0.4rem;
        }
        .exp-loc::before { content: '📍'; font-size: 0.7rem; }

        /* SKILLS */
        #skills { background: var(--bg-2); position: relative; z-index: 1; }
        .skills-cats { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 2.5rem; }
        .skill-cat {
          font-family: var(--font-mono); font-size: 0.68rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 0.28rem 0.75rem; border: 1px solid; border-radius: 1px;
        }
        .skills-cols {
          display: grid; grid-template-columns: 1fr 1fr; gap: 0 5rem;
        }

        /* CONTACT */
        #contact { background: var(--bg); position: relative; z-index: 1; }
        .contact-layout {
          display: grid; grid-template-columns: 1fr 1.7fr; gap: 5rem; align-items: start;
        }
        .contact-intro {
          font-size: 1rem; color: var(--text-secondary);
          font-weight: 300; line-height: 1.85; margin-bottom: 2.5rem;
        }
        .c-row { display: flex; gap: 1rem; margin-bottom: 1.6rem; align-items: flex-start; }
        .c-icon {
          width: 40px; height: 40px; background: var(--surface);
          border: 1px solid var(--border); display: flex;
          align-items: center; justify-content: center; flex-shrink: 0; font-size: 1rem;
        }
        .c-label {
          font-family: var(--font-mono); font-size: 0.66rem;
          letter-spacing: 0.15em; color: var(--text-secondary);
          text-transform: uppercase; margin-bottom: 0.2rem;
        }
        .c-val { font-size: 0.95rem; color: var(--text-primary); }
        .c-val a { color: var(--accent); text-decoration: none; }
        .c-val a:hover { text-decoration: underline; }

        .form { display: flex; flex-direction: column; gap: 1.1rem; }
        .fg { display: flex; flex-direction: column; gap: 0.4rem; }
        .fl {
          font-family: var(--font-mono); font-size: 0.66rem;
          letter-spacing: 0.15em; color: var(--text-secondary); text-transform: uppercase;
        }
        .fi, .fta {
          background: var(--surface); border: 1px solid var(--border);
          color: var(--text-primary); font-family: var(--font-body);
          font-size: 0.95rem; padding: 0.8rem 1rem; outline: none;
          transition: border-color 0.2s; font-weight: 300; resize: vertical;
        }
        .fi:focus, .fta:focus { border-color: rgba(74,222,128,0.4); box-shadow: 0 0 0 2px rgba(74,222,128,0.07); }
        .fta { min-height: 130px; }
        .fsub {
          font-family: var(--font-mono); font-size: 0.75rem;
          letter-spacing: 0.14em; text-transform: uppercase;
          padding: 0.9rem; background: var(--accent); color: #000;
          border: none; cursor: pointer; font-weight: 500; transition: all 0.25s;
        }
        .fsub:hover { background: var(--accent-2); box-shadow: 0 6px 20px rgba(74,222,128,0.3); }
        .fsub.sent { background: #34d399; }

        /* FOOTER */
        footer {
          border-top: 1px solid var(--border);
          padding: 2rem 3.5rem; display: flex;
          justify-content: space-between; align-items: center;
          position: relative; z-index: 1; flex-wrap: wrap; gap: 1rem;
        }
        .footer-name {
          font-family: var(--font-display); font-size: 1rem;
          color: var(--text-primary); font-weight: 300;
        }
        .footer-copy {
          font-family: var(--font-mono); font-size: 0.68rem;
          color: var(--text-secondary); letter-spacing: 0.08em;
        }

        /* RESPONSIVE */
        @media (max-width: 960px) {
          nav { padding: 1.1rem 1.5rem; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .hero-inner { padding: 8rem 1.5rem 5rem; }
          .hero-decore { display: none; }
          .about-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .photo-wrap { max-height: 300px; aspect-ratio: 4/3; }
          .skills-cols { grid-template-columns: 1fr; gap: 0; }
          .contact-layout { grid-template-columns: 1fr; gap: 3rem; }
          .section-wrap { padding: 5rem 1.5rem; }
          footer { padding: 1.5rem; }
          .exp-header { padding: 1.2rem 1.5rem; }
          .exp-body-inner { padding: 1.2rem 1.5rem 1.5rem; }
        }
        @media (max-width: 480px) {
          h1.hero-name { font-size: 3rem; }
          .hero-meta { gap: 1rem; }
        }
      `}</style>

      <HexBackground />

      {/* NAV */}
      <nav>
        <div className="nav-wordmark">
          <span className="nav-name">George Kekumu</span>
          <span className="nav-title">Nuclear Engineer</span>
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button className={activeSection === l ? "active" : ""} onClick={() => scrollTo(l)}>{l}</button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((l) => <button key={l} onClick={() => scrollTo(l)}>{l}</button>)}
      </div>

      {/* HERO */}
      <section id="home">
        <div className="hero-inner" style={{ animation: "heroIn 1s ease both" }}>
          <style>{`@keyframes heroIn { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }`}</style>
          <p className="hero-kicker">Nuclear Engineer · 20+ Years Experience</p>
          <h1 className="hero-name">
            George<br /><strong>Kekumu</strong>
          </h1>
          <p className="hero-tagline">
            Senior Nuclear Systems Engineer specializing in reactor physics, thermal-hydraulics, and radiation transport — from TVA operations to Oak Ridge research.
          </p>
          <div className="hero-meta">
            {[
              "Bartlett, TN",
              "TVA · ORAU · EnergySolutions",
              "M.S. Nuclear Eng — NC State",
              "MATLAB · MCNP · ANSYS · Python",
            ].map((m) => (
              <div className="meta-item" key={m}>
                <span className="meta-dot" />
                <span className="meta-text">{m}</span>
              </div>
            ))}
          </div>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo("Experience")}>View Experience</button>
            <button className="btn-ghost" onClick={() => scrollTo("Contact")}>Get In Touch</button>
          </div>
        </div>
        <div className="hero-decore" aria-hidden="true">20+</div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="section-wrap">
          <Reveal>
            <div className="s-header">
              <p className="s-eyebrow">01 · Profile</p>
              <h2 className="s-title">About <em>George</em></h2>
              <div className="s-rule" />
            </div>
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <div className="photo-wrap">
                <div className="photo-box">
                  {/* REPLACE: Change false → true and set src="/images/profile.jpg" */}
                  {true ? (
                    <img src="/public/images/about_image.jpg" alt="George Kekumu" />
                  ) : (
                    <div className="photo-ph">
                      <span>👤</span>
                      <span>ADD PHOTO</span>
                      <span style={{ fontSize: "0.6rem", opacity: 0.4 }}>src="/images/profile.jpg"</span>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="about-right">
                <p>
                  George Kekumu is a seasoned <strong>Nuclear Systems Engineer</strong> with over 20 years of progressive experience spanning commercial power generation, applied research, and nuclear safety engineering across Tennessee's nuclear corridor.
                </p>
                <p>
                  His career spans three landmark institutions — <em>Tennessee Valley Authority</em>, <em>Oak Ridge Associated Universities</em>, and <em>EnergySolutions</em> — giving him rare end-to-end perspective across reactor operations, research modeling, and decommissioning compliance.
                </p>
                <p>
                  George holds an <strong>M.S. in Nuclear Engineering from NC State University</strong> and a B.S. from the University of Tennessee, with deep expertise in <em>reactor physics, thermal-hydraulics, MCNP radiation transport,</em> and <em>NRC regulatory compliance</em>. His cross-disciplinary background makes him equally effective in engineering teams and research environments.
                </p>
                <div className="edu-cards">
                  {[
                    {
                      degree: "M.S. Nuclear Engineering",
                      school: "North Carolina State University · Raleigh, NC",
                      period: "Aug 2000 – May 2002",
                    },
                    {
                      degree: "B.S. Nuclear Engineering",
                      school: "University of Tennessee · Knoxville, TN",
                      period: "Aug 1993 – May 1997",
                    },
                  ].map((e) => (
                    <div className="edu-card" key={e.degree}>
                      <div className="edu-degree">{e.degree}</div>
                      <div className="edu-school">{e.school}</div>
                      <div className="edu-period">{e.period}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="section-wrap">
          <Reveal>
            <div className="s-header">
              <p className="s-eyebrow">02 · Career</p>
              <h2 className="s-title">Professional <em>Experience</em></h2>
              <div className="s-rule" />
            </div>
          </Reveal>
          <div className="exp-list">
            {EXPERIENCE.map((exp, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className={`exp-card ${openExp === i ? "open" : ""}`}>
                  <div className="exp-header" onClick={() => setOpenExp(openExp === i ? -1 : i)}>
                    <div className="exp-header-left">
                      <div className="exp-role">{exp.role}</div>
                      <div className="exp-org">{exp.org}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      <div className="exp-header-right">
                        <div className="exp-period">{exp.period}</div>
                        <div className="exp-duration">{exp.duration}</div>
                      </div>
                      <div className="exp-chevron">▼</div>
                    </div>
                  </div>
                  <div className="exp-body">
                    <div className="exp-body-inner">
                      <div className="exp-loc">{exp.location}</div>
                      <ul>
                        {exp.highlights.map((h, j) => (
                          <li key={j}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-wrap">
          <Reveal>
            <div className="s-header">
              <p className="s-eyebrow">03 · Expertise</p>
              <h2 className="s-title">Skills & <em>Tools</em></h2>
              <div className="s-rule" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="skills-cats">
              {Object.entries(catColors).map(([cat, color]) => (
                <span key={cat} className="skill-cat" style={{ borderColor: color, color }}>{cat}</span>
              ))}
            </div>
          </Reveal>
          <div className="skills-cols">
            {SKILLS.map((s, i) => <SkillBar key={s.name} skill={s} delay={i * 65} />)}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="section-wrap">
          <Reveal>
            <div className="s-header">
              <p className="s-eyebrow">04 · Contact</p>
              <h2 className="s-title">Get In <em>Touch</em></h2>
              <div className="s-rule" />
            </div>
          </Reveal>
          <div className="contact-layout">
            <Reveal>
              <div>
                <p className="contact-intro">
                  Open to senior nuclear engineering roles, consulting opportunities, and research collaborations. With over two decades of experience across TVA, ORAU, and EnergySolutions, George brings deep domain expertise to any nuclear energy initiative.
                </p>
                {[
                  { icon: "✉️", label: "Email", val: <a href="mailto:georgekekumu793@outlook.com">georgekekumu793@outlook.com</a> },
                  { icon: "📍", label: "Location", val: "Bartlett, TN 38134" },
                  { icon: "🏢", label: "Most Recent Role", val: "Nuclear Systems Engineer — TVA (14 years)" },
                  { icon: "🎓", label: "Education", val: "M.S. Nuclear Engineering — NC State, 2002" },
                ].map(({ icon, label, val }) => (
                  <div className="c-row" key={label}>
                    <div className="c-icon">{icon}</div>
                    <div>
                      <div className="c-label">{label}</div>
                      <div className="c-val">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={150}>
              <form className="form" onSubmit={handleSubmit}>
                <div className="fg">
                  <label className="fl">Name</label>
                  <input className="fi" type="text" required placeholder="Your name"
                    value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="fg">
                  <label className="fl">Email</label>
                  <input className="fi" type="email" required placeholder="your@email.com"
                    value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="fg">
                  <label className="fl">Message</label>
                  <textarea className="fta" required placeholder="Your message..."
                    value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                </div>
                <button className={`fsub ${submitted ? "sent" : ""}`} type="submit">
                  {submitted ? "✓ Message Sent!" : "Send Message →"}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer>
        <span className="footer-name">George Kekumu</span>
        <span className="footer-copy">© 2025 · NUCLEAR SYSTEMS ENGINEER · BARTLETT, TN</span>
      </footer>
    </>
  );
}
