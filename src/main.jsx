import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Braces, Layers3, Sparkles, ExternalLink, Download,
  GraduationCap, BriefcaseBusiness, Award, Globe, CheckCircle2
} from "lucide-react";
import "./style.css";

const projects = [
  {
    number: "01",
    title: "AI Interview Preparation Platform",
    type: "Full Stack · Interview Preparation",
    description: "A platform concept for practicing mock interviews, managing authentication, exploring generated questions and tracking preparation progress.",
    stack: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs"],
    accent: "violet",
    icon: "✳",
    github: "#",
    live: "#"
  },
  {
    number: "02",
    title: "Human Health Symptom Checker",
    type: "Web App · Machine Learning",
    description: "A symptom-based application that explores possible health conditions and presents ranked prediction results with a simple, accessible interface.",
    stack: ["Python", "Streamlit", "Machine Learning", "SQLite"],
    accent: "pink",
    icon: "✚",
    github: "#",
    live: "#"
  },
  {
    number: "03",
    title: "Photo Gallery Web App",
    type: "Frontend · API Integration",
    description: "A responsive photo gallery with image search, favourites, loading states and error handling using an image API.",
    stack: ["React.js", "JavaScript", "HTML", "CSS", "REST API"],
    accent: "blue",
    icon: "▧",
    github: "https://github.com/janhvihurdale/celebrare-photo-gallery",
    live: "#"
  }
];

const skillGroups = [
  { title: "Frontend Development", icon: <Braces size={19}/>, skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"] },
  { title: "Backend Development", icon: <Code2 size={19}/>, skills: ["Core Java", "Spring Boot", "JDBC", "Node.js", "REST APIs"] },
  { title: "Database & Tools", icon: <Database size={19}/>, skills: ["MySQL", "SQLite", "Supabase", "Git", "GitHub", "VS Code"] },
  { title: "Core Foundations", icon: <Layers3 size={19}/>, skills: ["OOP", "Data Structures", "DBMS", "Operating Systems", "Computer Networks"] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ["home", "about", "skills", "projects", "experience", "contact"];
      let current = "Home";
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 180) current = id[0].toUpperCase() + id.slice(1);
      });
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const submitContact = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:janhvi.hurdale@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">JH</span><span>janhvi<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(item =>
            <a key={item} className={active === item ? "nav-link active" : "nav-link"} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line"/></div>
            <p className="hello">Hello, I'm</p>
            <h1>Janhvi<br/><span className="gradient-text">Hurdale.</span></h1>
            <div className="role-line"><span className="role-cursor">✦</span> Java Full Stack Developer</div>
            <p className="hero-description">I build thoughtful digital experiences by bringing clean frontend interfaces and reliable backend logic together.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="#contact">Get in touch <ArrowRight size={16}/></a>
              <a className="button button-ghost" href="/Janhvi-Hurdale-Resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> Resume</a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/janhvihurdale" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <a href="https://linkedin.com/in/janhvi-hurdale-2497112b2" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
              <span className="social-divider"/><span className="social-caption">Based in Pune, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="photo-glow"/>
            <div className="photo-frame">
              {!photoFailed ? <img src="/profile.jpg" alt="Janhvi Hurdale" onError={() => setPhotoFailed(true)} /> : <div className="photo-placeholder"><span>JH</span><small>ADD YOUR PHOTO</small></div>}
              <div className="photo-overlay"/>
            </div>
            <div className="floating-card card-code"><Code2 size={17}/><span>Clean code</span><b>✦</b></div>
            <div className="floating-card card-stack"><span className="stack-symbol">{"</>"}</span><div><b>Full Stack</b><small>Development</small></div></div>
            <div className="floating-card card-spark"><Sparkles size={19}/></div>
            <div className="visual-caption"><span>01 / 06</span><i/> DEVELOPER PORTFOLIO</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        </section>

        <section className="about section-wrap section-space" id="about">
          <div className="section-heading reveal"><span className="section-kicker">01 — ABOUT ME</span><h2>Building with <span className="gradient-text">curiosity.</span></h2></div>
          <div className="about-grid">
            <div className="about-intro reveal"><p className="lead">I’m a Computer Science Engineering student with a passion for creating useful, intuitive and well-crafted web applications.</p><p>I enjoy working across the stack — from shaping responsive user interfaces to developing backend services and connecting databases through APIs. I’m continuously learning, experimenting and turning ideas into working projects.</p><a className="text-link" href="#contact">Let’s build something <ArrowUpRight size={16}/></a></div>
            <div className="about-stats reveal">
              <div className="stat-card"><span className="stat-number">2027</span><span className="stat-label">Graduation target</span></div>
              <div className="stat-card"><span className="stat-number">Full</span><span className="stat-label">Stack mindset</span></div>
              <div className="stat-card"><span className="stat-number">03</span><span className="stat-label">Featured projects</span></div>
              <div className="stat-card stat-note"><Sparkles size={20}/><span>Always learning.<br/>Always building.</span></div>
            </div>
          </div>
          <div className="education-strip reveal"><div className="edu-icon"><GraduationCap size={22}/></div><div><small>EDUCATION</small><b>B.Tech — Computer Science & Engineering</b><span>M.S. Bidve Engineering College, Latur · Present · CGPA 7.6/10</span></div><span className="edu-tag">UNDERGRADUATE</span></div>
        </section>

        <section className="skills section-wrap section-space" id="skills">
          <div className="section-heading reveal"><span className="section-kicker">02 — MY TOOLKIT</span><h2>Skills & <span className="gradient-text">technologies.</span></h2><p className="section-subtitle">The tools I use to design, develop and bring ideas to life.</p></div>
          <div className="skills-grid">
            {skillGroups.map((group, i) => <article className={`skill-card reveal delay-${i+1}`} key={group.title}><div className="skill-card-top"><span className="skill-icon">{group.icon}</span><span className="skill-index">0{i+1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}
          </div>
        </section>

        <section className="projects section-wrap section-space" id="projects">
          <div className="section-heading reveal"><span className="section-kicker">03 — SELECTED WORK</span><h2>Things I've <span className="gradient-text">built.</span></h2><p className="section-subtitle">A selection of projects where I explore ideas and put my skills into practice.</p></div>
          <div className="projects-grid">
            {projects.map((project, i) => <article className={`project-card ${project.accent} reveal delay-${i+1}`} key={project.number}>
              <div className="project-art"><span className="project-number">{project.number} / 03</span><span className="project-art-icon">{project.icon}</span><div className="art-orb orb-one"/><div className="art-orb orb-two"/><span className="art-label">PROJECT<br/>SHOWCASE</span></div>
              <div className="project-content"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.github !== "#" ? <a href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={15}/></a> : <span className="coming-soon">Repository link to be added</span>}<span className="project-arrow"><ArrowUpRight size={18}/></span></div></div>
            </article>)}
          </div>
        </section>

        <section className="experience section-wrap section-space" id="experience">
          <div className="section-heading reveal"><span className="section-kicker">04 — EXPERIENCE & GROWTH</span><h2>Learning by <span className="gradient-text">doing.</span></h2></div>
          <div className="timeline">
            <div className="timeline-item reveal"><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-body"><div className="timeline-meta"><span>INTERNSHIP</span><span>Jan 2026 – Apr 2026</span></div><h3>Full Stack Developer Intern</h3><p>Developed and enhanced web applications using Java, Spring Boot, React.js, HTML, CSS, Bootstrap and JavaScript. Designed REST APIs, integrated MySQL persistence, performed testing and debugging, and collaborated using Git/GitHub in an Agile workflow.</p><div className="project-stack"><span>Web Development</span><span>APIs</span><span>Application Development</span></div></div></div>
            <div className="timeline-item reveal"><div className="timeline-marker"><Award size={17}/></div><div className="timeline-body"><div className="timeline-meta"><span>COMMUNITY & ACHIEVEMENTS</span><span>Ongoing learning</span></div><h3>Learning beyond the classroom</h3><p>Participated in technical communities, coding activities, student initiatives and learning programs to grow both technical and collaboration skills.</p><div className="project-stack"><span>HackerRank</span><span>Campus Activities</span><span>Technical Learning</span></div></div></div>
          </div>
        </section>

        <section className="contact section-wrap section-space" id="contact">
          <div className="contact-panel reveal">
            <div className="contact-copy"><span className="section-kicker">05 — GET IN TOUCH</span><h2>Have a project<br/>in <span className="gradient-text">mind?</span></h2><p>I'm open to internships, entry-level opportunities and exciting collaborations. Let's connect and create something meaningful.</p><div className="contact-social"><a href="https://linkedin.com/in/janhvi-hurdale-2497112b2" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a><a href="https://github.com/janhvihurdale" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a></div></div>
            <form className="contact-form" onSubmit={submitContact}><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Your message<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me a little about your idea..."/></label><button className="button button-primary submit-button" type="submit">Send message <ArrowUpRight size={17}/></button>{sent && <small className="form-hint"><CheckCircle2 size={14}/> Your email app should open with the message ready to send.</small>}<small className="form-hint">Set your email address in <code>src/main.jsx</code> before publishing.</small></form>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">JH</span><span>janhvi<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity <span className="heart">♥</span></span><span>© {new Date().getFullYear()} Janhvi Hurdale</span></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
