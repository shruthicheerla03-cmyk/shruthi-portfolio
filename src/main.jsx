import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, BrainCircuit, Layers3, BriefcaseBusiness, GraduationCap,
  Trophy, ExternalLink, Download, MapPin, Sparkles, Terminal, Globe2
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Shruthi Cheerla",
  role: "Full Stack Developer Intern",
  location: "Hyderabad, India",
  intro: "I build practical, thoughtful software — from full-stack applications to data-driven tools.",
  about: "I'm a third-year B.Tech student in Computer Science and Engineering (Data Science) at Geethanjali College of Engineering and Technology. I enjoy turning ideas into useful products, solving problems, and learning how systems work end to end.",
  email: "shruthicheerla03@gmail.com",
  github: "https://github.com/shruthicheerla03-cmyk",
  linkedin: "https://www.linkedin.com/in/shruthi-cheerla-25815b33b"
};

const skills = [
  { title: "Programming", icon: Code2, items: ["Python", "Java", "JavaScript", "TypeScript", "C++ (Basics)", "Rust"] },
  { title: "Web & Backend", icon: Layers3, items: ["React.js", "Node.js", "Express.js", "Flask", "REST APIs", "Firebase"] },
  { title: "Databases", icon: Database, items: ["MySQL", "Microsoft SQL Server", "PostgreSQL", "MongoDB", "Firestore", "Redis"] },
  { title: "Data & AI", icon: BrainCircuit, items: ["Machine Learning", "Pandas", "NumPy", "Scikit-learn", "Data Analysis", "Power BI"] }
];

const projects = [
  {
    number: "01",
    name: "Smart Document-to-Excel Agent",
    type: "Python · Streamlit · OCR",
    description: "A document-processing application that extracts tabular information from PDFs and organizes it into structured Excel workbooks.",
    details: ["PDF table extraction with pdfplumber", "OCR workflow planned for scanned documents", "Excel output with validation and extraction logs"],
    tags: ["Python", "Streamlit", "pdfplumber", "Pandas", "OpenPyXL"],
    accent: "violet",
    link: ""
  },
  {
    number: "02",
    name: "Placement Exam Platform",
    type: "Full Stack · Production Project",
    description: "A placement assessment platform designed to conduct structured, multi-round exams for students and provide administration tools.",
    details: ["Student and admin roles with Firebase Authentication", "Aptitude, core CSE and DSA assessment rounds", "Firestore-backed data and admin analytics"],
    tags: ["React", "Firebase", "Firestore", "JavaScript"],
    accent: "cyan",
    link: ""
  },
  {
    number: "03",
    name: "AIFIR — AI-powered FIR Registration",
    type: "AI · Full Stack · Public Sector",
    description: "An AI-powered FIR registration system developed for the Anantapur Police Department, supporting a more streamlined complaint registration process.",
    details: ["Built to simplify complaint registration", "Designed to reduce manual effort", "Project launched with the Anantapur Police Department"],
    tags: ["AI/ML", "Full Stack", "Automation"],
    accent: "orange",
    link: ""
  }
];

const achievements = [
  { title: "INCUXAI Internship", note: "AI/ML and full-stack development · Merit stipend" },
  { title: "Code Builders", note: "1st Prize" },
  { title: "AIML Event", note: "Cash prize — ₹3,500" },
  { title: "Certifications", note: "Cisco Python Essentials · Networking Academy · HackerRank SQL Basic & Intermediate" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S.</span><span>SHRUTHI CHEERLA</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <h1>Building ideas<br />into <span className="gradient-text">real things.</span></h1>
            <p className="hero-lede">Hey, I'm <strong>Shruthi</strong> — a Full Stack Developer Intern passionate about building useful and impactful applications.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch <ArrowDown size={16} /></a>
              <a className="button button-ghost" href="/resume.pdf" download="Shruthi_Cheerla_Resume.pdf">
  <Download size={17} /> Download Resume
</a>
            </div>
            <div className="hero-meta"><span><MapPin size={14} /> Hyderabad, India</span><span className="meta-divider" /><span>B.Tech · CSE (Data Science) · 2028</span></div>
          </div>
          <div className="hero-art" aria-label="Decorative developer terminal">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-glow" />
            <div className="terminal-card">
              <div className="terminal-head"><div className="traffic"><i /><i /><i /></div><span>shruthi@portfolio ~</span><span className="terminal-lock">●</span></div>
              <div className="terminal-body">
                <div className="code-line"><span className="ln">01</span><span className="purple">const</span> developer = {'{'}</div>
                <div className="code-line indent"><span className="ln">02</span>name: <span className="green">'Shruthi'</span>,</div>
                <div className="code-line indent"><span className="ln">03</span>focus: <span className="green">'Building'</span>,</div>
                <div className="code-line indent"><span className="ln">04</span>curiosity: <span className="orange">Infinity</span>,</div>
                <div className="code-line indent"><span className="ln">05</span>coffee: <span className="blue">true</span></div>
                <div className="code-line"><span className="ln">06</span>{'}'};</div>
                <div className="terminal-output"><span className="prompt">➜</span> Ready to create something great<span className="cursor">_</span></div>
              </div>
            </div>
            <div className="float-chip chip-top"><Code2 size={15} /> clean code</div>
            <div className="float-chip chip-bottom"><Sparkles size={15} /> curious mind</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="section-heading-row"><h2>Curious by nature.<br /><span className="muted-heading">Builder by choice.</span></h2><p className="section-intro">{profile.about}</p></div>
          <div className="about-strip">
            <div className="about-stat"><span className="stat-value">2028</span><span className="stat-label">Graduating</span></div>
            <div className="about-stat"><span className="stat-value">03+</span><span className="stat-label">Featured projects</span></div>
            <div className="about-stat"><span className="stat-value">AI + SWE</span><span className="stat-label">Areas of interest</span></div>
            <div className="about-note"><GraduationCap size={19} /><span>Geethanjali College of Engineering and Technology</span></div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading-row"><h2>Tools I use to<br /><span className="muted-heading">make things happen.</span></h2><p className="section-intro">A growing toolkit across software development, databases, and data science. Always learning, always building.</p></div>
          <div className="skills-grid">
            {skills.map(({title, icon: Icon, items}, i) => <article className="skill-card" key={title}><div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="skill-index">0{i+1}</span></div><h3>{title}</h3><div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}
          </div>
          <div className="more-skills"><span className="mono-label">ALSO FAMILIAR WITH</span><p>DSA · OOP · DBMS · Operating Systems · Computer Networks · Git & GitHub · Docker · Postman · PyTest fundamentals</p></div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading-row"><h2>Projects with<br /><span className="muted-heading">a purpose.</span></h2><p className="section-intro">A few things I've worked on — solving real problems, learning by building, and taking ideas closer to production.</p></div>
          <div className="project-list">
            {projects.map(p => <article className={`project-card ${p.accent}`} key={p.number}>
              <div className="project-number">{p.number}</div>
              <div className="project-main"><div className="project-type">{p.type}</div><h3>{p.name}</h3><p className="project-desc">{p.description}</p><ul>{p.details.map(d => <li key={d}>{d}</li>)}</ul><div className="tag-list">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div></div>
              <div className="project-visual"><div className="visual-orb"><span>{p.number}</span></div><div className="visual-caption"><span className="visual-line" /> {p.accent === "violet" ? "DOCUMENT INTELLIGENCE" : p.accent === "cyan" ? "ASSESSMENT PLATFORM" : "CIVIC TECHNOLOGY"}</div></div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <div className="section-kicker">04 / EXPERIENCE & MILESTONES</div>
          <div className="section-heading-row"><h2>Learning, doing,<br /><span className="muted-heading">making progress.</span></h2><p className="section-intro">Every experience is a chance to learn something new and contribute to something meaningful.</p></div>
          <div className="timeline">
            <div className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={17} /></div><div className="timeline-content"><div className="timeline-meta">INTERNSHIP · INCUXAI</div><h3>Full Stack Developer Intern</h3><p>Worked on AI/ML and full-stack project development as part of the INCUXAI team. Received a merit stipend of ₹5,000 per month.</p></div><span className="timeline-date">Internship</span></div>
            <div className="timeline-item"><div className="timeline-marker"><Trophy size={17} /></div><div className="timeline-content"><div className="timeline-meta">ACHIEVEMENTS</div><h3>Highlights & certifications</h3><div className="achievement-list">{achievements.slice(1).map(a => <div className="achievement" key={a.title}><strong>{a.title}</strong><span>{a.note}</span></div>)}</div></div></div>
            <div className="timeline-item"><div className="timeline-marker"><GraduationCap size={17} /></div><div className="timeline-content"><div className="timeline-meta">EDUCATION · 2028</div><h3>B.Tech — CSE (Data Science)</h3><p>Geethanjali College of Engineering and Technology, Hyderabad.</p></div><span className="timeline-date">Undergraduate</span></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-wrap">
            <div className="section-kicker">05 / WHAT'S NEXT?</div>
            <div className="contact-layout"><div><h2>Have an idea?<br /><span className="gradient-text">Let's build it.</span></h2><p>I'm interested in software engineering opportunities, internships, collaborations, and projects that make an impact.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17} /></a></div>
              
            </div><div className="contact-links">
  <a href={`mailto:${profile.email}`}>
    <span className="contact-icon"><Mail size={18} /></span>
    <span><small>EMAIL</small>{profile.email}</span>
    <ArrowUpRight size={17} />
  </a>

  <a href={profile.github} target="_blank" rel="noreferrer">
    <span className="contact-icon"><Github size={18} /></span>
    <span><small>GITHUB</small>{profile.github.replace("https://", "")}</span>
    <ArrowUpRight size={17} />
  </a>

  <a href={profile.linkedin} target="_blank" rel="noreferrer">
    <span className="contact-icon"><Linkedin size={18} /></span>
    <span><small>LINKEDIN</small>{profile.linkedin.replace("https://", "")}</span>
    <ArrowUpRight size={17} />
  </a>
</div>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S.</span><span>SHRUTHI CHEERLA</span></a><span>Designed & built with curiosity. © {new Date().getFullYear()}</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
