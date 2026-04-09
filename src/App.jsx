import { useState, useEffect, useRef } from "react";

function downloadResume() {
  const link = document.createElement("a");
  link.href = "/KunalOResume.pdf";
  link.download = "Kunal_Sharma_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

const SKILLS = {
  "Languages & Frameworks": ["Java 8/11/17", "Spring Boot", "Spring MVC", "Spring Security", "JPA/Hibernate"],
  "Architecture & Design": ["Microservices", "Clean Architecture", "Design Patterns", "Scalable System Design"],
  "API & Security": ["RESTful APIs", "JWT Auth", "OAuth2", "Swagger/OpenAPI"],
  "Data Management": ["MySQL", "Oracle DB", "SQL Optimization", "DB Indexing"],
  "Messaging & Events": ["Apache Kafka", "Event-Driven Architecture"],
  "Cloud & DevOps": ["AWS (EC2, S3, RDS)", "Docker", "Jenkins CI/CD", "Git/GitHub"],
  "Testing & Tools": ["Postman", "JUnit/Mockito", "Maven/Gradle"],
};

const EXPERIENCE = [
  {
    company: "Tata Consultancy Services",
    role: "Java Developer",
    period: "Aug 2024 – Present",
    location: "Gurugram, Haryana",
    points: [
      "Architected scalable Microservices using Java, Spring Boot, and REST APIs for enterprise banking applications.",
      "Optimized Oracle Database with high-performance SQL/PL/SQL scripts for complex transactions and automated reporting.",
      "Streamlined business workflows using Red Hat BPM to automate loan rule validations and approval processes.",
      "Orchestrated CI/CD pipelines via Jenkins for automated builds and deployments across environments.",
      "Enhanced system resilience through rigorous code reviews, JUnit/TestNG testing, and performance tuning.",
    ],
    color: "#0ea5e9",
  },
  {
    company: "SV Foundation",
    role: "Internship – Data & ML Engineer",
    period: "Aug 2023 – Dec 2023",
    location: "Remote",
    points: [
      "Engineered NLP solutions with Word2Vec models for Text Summarization and Sentiment Analysis.",
      "Developed scalable data pipelines for Topic Modeling on 50 years of historical web-scraped data.",
      "Integrated and deployed ML models into production environments with seamless API integration.",
    ],
    color: "#8b5cf6",
  },
];

const PROJECTS = [
  {
    name: "GearUp",
    subtitle: "Sports Gear E-Commerce Platform",
    description:
      "A scalable e-commerce app built with Spring Boot to manage product catalogs, dynamic filtering, and checkout workflows.",
    highlights: [
      "Spring Security + JWT with Role-Based Access Control (RBAC) and OAuth2 via Google & GitHub",
      "Normalized Oracle SQL schema with Spring Data JPA/Hibernate for transaction management",
      "Dynamic React.js frontend with state management and seamless API consumption",
    ],
    stack: ["Java", "Spring Boot", "Spring MVC", "JPA", "MySQL", "React JS", "Docker", "Git"],
    link: "https://gearup-sage.vercel.app/",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Section({ id, children, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <section
      id={id}
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        padding: "5rem 0",
      }}
    >
      {children}
    </section>
  );
}

function Tag({ label, color = "#0ea5e9" }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: 500,
      background: color + "22",
      color: color,
      border: `1px solid ${color}44`,
      margin: "3px",
      letterSpacing: "0.02em",
    }}>{label}</span>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = NAV_LINKS.map(l => document.getElementById(l.toLowerCase()));
      const current = sections.find(s => s && s.getBoundingClientRect().top < 120);
      if (current) setActive(current.id.charAt(0).toUpperCase() + current.id.slice(1));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("kunals7888@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const styles = {
    root: {
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: "#0b0f1a",
      color: "#e2e8f0",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: scrolled ? "rgba(11,15,26,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
      transition: "all 0.3s ease",
      padding: "0 2rem",
    },
    navInner: {
      maxWidth: "1100px",
      margin: "0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "64px",
    },
    logo: {
      fontSize: "20px",
      fontWeight: 700,
      background: "linear-gradient(135deg, #0ea5e9, #8b5cf6)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      letterSpacing: "-0.5px",
      cursor: "pointer",
    },
    navLinks: {
      display: "flex",
      gap: "8px",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: (isActive) => ({
      padding: "6px 14px",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: 500,
      cursor: "pointer",
      color: isActive ? "#0ea5e9" : "#94a3b8",
      background: isActive ? "rgba(14,165,233,0.1)" : "transparent",
      border: isActive ? "1px solid rgba(14,165,233,0.25)" : "1px solid transparent",
      transition: "all 0.2s",
    }),
    container: { maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" },
    heroSection: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      padding: "0 2rem",
      position: "relative",
      overflow: "hidden",
    },
    heroBg: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(ellipse 80% 60% at 60% 50%, rgba(14,165,233,0.08) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(139,92,246,0.07) 0%, transparent 60%)",
      pointerEvents: "none",
    },
    heroGrid: {
      position: "absolute",
      inset: 0,
      backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
      pointerEvents: "none",
    },
    heroContent: { maxWidth: "1100px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1 },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      padding: "5px 14px",
      borderRadius: "999px",
      background: "rgba(14,165,233,0.1)",
      border: "1px solid rgba(14,165,233,0.25)",
      color: "#0ea5e9",
      fontSize: "13px",
      fontWeight: 500,
      marginBottom: "1.5rem",
    },
    dot: { width: 7, height: 7, borderRadius: "50%", background: "#0ea5e9", animation: "pulse 2s infinite" },
    h1: {
      fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
      fontWeight: 800,
      lineHeight: 1.1,
      margin: "0 0 1rem",
      letterSpacing: "-1.5px",
      color: "#f1f5f9",
    },
    accent: { background: "linear-gradient(135deg, #0ea5e9, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
    heroSub: { fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#94a3b8", maxWidth: "560px", lineHeight: 1.7, marginBottom: "2.5rem" },
    heroCTA: { display: "flex", gap: "12px", flexWrap: "wrap" },
    btnPrimary: {
      padding: "12px 28px",
      borderRadius: "10px",
      background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
      color: "#fff",
      fontWeight: 600,
      fontSize: "15px",
      border: "none",
      cursor: "pointer",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    btnSecondary: {
      padding: "12px 28px",
      borderRadius: "10px",
      background: "transparent",
      color: "#e2e8f0",
      fontWeight: 600,
      fontSize: "15px",
      border: "1px solid rgba(255,255,255,0.15)",
      cursor: "pointer",
      transition: "all 0.2s",
    },
    sectionLabel: {
      fontSize: "12px",
      fontWeight: 700,
      color: "#0ea5e9",
      textTransform: "uppercase",
      letterSpacing: "3px",
      marginBottom: "0.75rem",
    },
    sectionTitle: {
      fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
      fontWeight: 800,
      color: "#f1f5f9",
      marginBottom: "3rem",
      letterSpacing: "-0.5px",
    },
    card: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "16px",
      padding: "1.75rem",
      transition: "border-color 0.3s, transform 0.3s",
    },
    skillGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" },
    expGrid: { display: "flex", flexDirection: "column", gap: "24px" },
    timeline: { position: "relative", paddingLeft: "32px" },
    timelineDot: (color) => ({
      position: "absolute",
      left: -8,
      top: "4px",
      width: 16,
      height: 16,
      borderRadius: "50%",
      background: color,
      border: "2px solid #0b0f1a",
      boxShadow: `0 0 0 3px ${color}33`,
    }),
    timelineLine: { position: "absolute", left: 0, top: "20px", bottom: 0, width: "1px", background: "rgba(255,255,255,0.07)" },
    contactCard: {
      background: "rgba(14,165,233,0.05)",
      border: "1px solid rgba(14,165,233,0.2)",
      borderRadius: "20px",
      padding: "3rem",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    },
  };

  return (
    <div style={styles.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
        @keyframes float { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-8px);} }
        .card-hover:hover { border-color: rgba(14,165,233,0.3) !important; transform: translateY(-3px) !important; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(14,165,233,0.35); }
        .btn-secondary:hover { background: rgba(255,255,255,0.07) !important; }
        .nav-link:hover { color: #e2e8f0 !important; background: rgba(255,255,255,0.05) !important; }
        ul { padding-left: 1.2rem; }
        li { margin-bottom: 6px; color: #94a3b8; font-size: 14px; line-height: 1.6; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #0b0f1a; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-menu { display: none !important; }
        }
      `}</style>

      {/* Navbar */}
      <nav style={styles.nav}>
        <div style={styles.navInner}>
          <div style={styles.logo} onClick={() => scrollTo("about")}>KS</div>
          <ul style={styles.navLinks} className="desktop-nav">
            {NAV_LINKS.map(l => (
              <li key={l}>
                <span
                  className="nav-link"
                  style={styles.navLink(active === l)}
                  onClick={() => scrollTo(l)}
                >{l}</span>
              </li>
            ))}
          </ul>
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(o => !o)}
            style={{ background: "none", border: "none", color: "#e2e8f0", cursor: "pointer", fontSize: "22px", display: "none", alignItems: "center" }}
          >{menuOpen ? "✕" : "☰"}</button>
        </div>
        {menuOpen && (
          <div className="mobile-menu" style={{ background: "rgba(11,15,26,0.97)", padding: "1rem 2rem 1.5rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            {NAV_LINKS.map(l => (
              <div key={l} onClick={() => scrollTo(l)} style={{ padding: "10px 0", color: active === l ? "#0ea5e9" : "#94a3b8", fontWeight: 500, cursor: "pointer", fontSize: "15px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>{l}</div>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="about" style={styles.heroSection}>
        <div style={styles.heroBg} />
        <div style={styles.heroGrid} />
        <div style={styles.heroContent}>
          <div style={{ animation: "float 6s ease-in-out infinite" }}>
            <div style={styles.badge}>
              <div style={styles.dot} />
              Available for opportunities
            </div>
          </div>
          <h1 style={styles.h1}>
            Hi, I'm <span style={styles.accent}>Kunal Sharma</span>
          </h1>
          <p style={{ ...styles.heroSub }}>
            Results-driven <strong style={{ color: "#e2e8f0" }}>Java Backend Developer</strong> with 2+ years of experience architecting scalable microservices. Specializing in Spring Boot, cloud-native AWS solutions, and high-performance distributed systems.
          </p>
          <div style={styles.heroCTA}>
            <button className="btn-primary" style={styles.btnPrimary} onClick={() => scrollTo("Projects")}>View Projects</button>
            <button className="btn-secondary" style={styles.btnSecondary} onClick={() => scrollTo("Contact")}>Get In Touch</button>
            <button className="btn-secondary" style={{ ...styles.btnSecondary, display: "flex", alignItems: "center", gap: "7px" }} onClick={downloadResume}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Resume
            </button>
          </div>

          <div style={{ display: "flex", gap: "2.5rem", marginTop: "3.5rem", flexWrap: "wrap" }}>
            {[["2+", "Years Experience"], ["1", "Production Project"], ["10+", "Technologies"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontSize: "2rem", fontWeight: 800, background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
                <div style={{ fontSize: "13px", color: "#64748b", marginTop: "2px" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <Section id="skills">
        <div style={styles.container}>
          <div style={styles.sectionLabel}>What I know</div>
          <div style={styles.sectionTitle}>Technical Skills</div>
          <div style={styles.skillGrid}>
            {Object.entries(SKILLS).map(([category, items], i) => (
              <div
                key={category}
                className="card-hover"
                style={{ ...styles.card, transitionDelay: `${i * 60}ms` }}
              >
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#0ea5e9", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px" }}>{category}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                  {items.map(s => <Tag key={s} label={s} color={i % 2 === 0 ? "#0ea5e9" : "#8b5cf6"} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience">
        <div style={styles.container}>
          <div style={styles.sectionLabel}>Where I've worked</div>
          <div style={styles.sectionTitle}>Experience</div>
          <div style={styles.expGrid}>
            {EXPERIENCE.map((exp, i) => (
              <div key={exp.company} className="card-hover" style={{ ...styles.card, position: "relative" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px", marginBottom: "1rem" }}>
                  <div>
                    <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "2px" }}>{exp.role}</h3>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: exp.color }}>{exp.company}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "13px", color: "#64748b", background: "rgba(255,255,255,0.05)", padding: "4px 12px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.08)" }}>{exp.period}</div>
                    <div style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }}>{exp.location}</div>
                  </div>
                </div>
                <ul style={{ paddingLeft: "1rem" }}>
                  {exp.points.map(p => <li key={p} style={{ color: "#94a3b8", fontSize: "14px", lineHeight: 1.7, marginBottom: "6px" }}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects">
        <div style={styles.container}>
          <div style={styles.sectionLabel}>What I've built</div>
          <div style={styles.sectionTitle}>Projects</div>
          {PROJECTS.map(p => (
            <div key={p.name} className="card-hover" style={{ ...styles.card, background: "rgba(14,165,233,0.04)", borderColor: "rgba(14,165,233,0.15)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "1rem" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                    <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#f1f5f9" }}>{p.name}</h3>
                    <span style={{ fontSize: "12px", padding: "2px 10px", borderRadius: "999px", background: "rgba(14,165,233,0.15)", color: "#0ea5e9", border: "1px solid rgba(14,165,233,0.3)" }}>Full Stack</span>
                  </div>
                  <div style={{ fontSize: "14px", color: "#64748b" }}>{p.subtitle}</div>
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "6px",
                    padding: "8px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: 600,
                    background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: "#fff",
                    textDecoration: "none", whiteSpace: "nowrap",
                    boxShadow: "0 4px 15px rgba(14,165,233,0.25)",
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  Live Demo
                </a>
              </div>
              <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.7, marginBottom: "1.25rem" }}>{p.description}</p>
              <div style={{ marginBottom: "1.25rem" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#0ea5e9", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "10px" }}>Key Features</div>
                <ul>
                  {p.highlights.map(h => <li key={h} style={{ color: "#94a3b8", fontSize: "14px", lineHeight: 1.7 }}>{h}</li>)}
                </ul>
              </div>
              <div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#8b5cf6", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "8px" }}>Tech Stack</div>
                <div>{p.stack.map(t => <Tag key={t} label={t} color="#8b5cf6" />)}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education">
        <div style={styles.container}>
          <div style={styles.sectionLabel}>Academic background</div>
          <div style={styles.sectionTitle}>Education</div>
          <div className="card-hover" style={{ ...styles.card, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <div style={{ width: 56, height: 56, borderRadius: "14px", background: "linear-gradient(135deg, #0ea5e9, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", flexShrink: 0 }}>🎓</div>
              <div>
                <div style={{ fontSize: "1.15rem", fontWeight: 700, color: "#f1f5f9" }}>B.Tech (Hons.) in Computer Science Engineering</div>
                <div style={{ fontSize: "14px", color: "#0ea5e9", fontWeight: 600, marginTop: "3px" }}>Lovely Professional University</div>
                <div style={{ fontSize: "13px", color: "#64748b", marginTop: "3px" }}>Jalandhar, Punjab</div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "13px", color: "#64748b", background: "rgba(255,255,255,0.05)", padding: "4px 14px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.08)", marginBottom: "8px" }}>Aug 2020 – Jun 2024</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, background: "linear-gradient(135deg,#0ea5e9,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CGPA: 8.0</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <div style={styles.container}>
          <div style={styles.sectionLabel}>Let's connect</div>
          <div style={styles.sectionTitle}>Get In Touch</div>
          <div style={styles.contactCard}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(14,165,233,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
            <h3 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#f1f5f9", marginBottom: "1rem", position: "relative" }}>Open to new opportunities</h3>
            <p style={{ color: "#94a3b8", fontSize: "15px", maxWidth: "500px", margin: "0 auto 2.5rem", lineHeight: 1.7, position: "relative" }}>
              Whether you have a role in mind or just want to say hi — my inbox is always open!
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
              <button className="btn-primary" style={styles.btnPrimary} onClick={copyEmail}>
                {copied ? "✓ Copied!" : "📧 kunals7888@gmail.com"}
              </button>
              <a href="tel:+917888369668" style={{ ...styles.btnSecondary, textDecoration: "none", padding: "12px 24px", borderRadius: "10px", fontWeight: 600, fontSize: "15px", display: "inline-block" }}>
                📞 +91-7888369668
              </a>
              <button
                className="btn-secondary"
                style={{ ...styles.btnSecondary, display: "inline-flex", alignItems: "center", gap: "7px" }}
                onClick={downloadResume}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Resume
              </button>
            </div>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "1.75rem", position: "relative" }}>
              {[["LinkedIn", "https://www.linkedin.com/in/kunal-sharma-01337a176/"], ["GitHub", "https://github.com"]].map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noreferrer" style={{ color: "#64748b", fontSize: "14px", textDecoration: "none", borderBottom: "1px solid rgba(100,116,139,0.4)", paddingBottom: "2px", transition: "color 0.2s" }}>{name}</a>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "2rem", textAlign: "center", color: "#334155", fontSize: "13px" }}>
        <span>© 2025 Kunal Sharma · Built with React</span>
      </footer>
    </div>
  );
}