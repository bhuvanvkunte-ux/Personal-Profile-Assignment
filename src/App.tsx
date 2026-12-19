import { useEffect, useState, type FormEvent } from "react";
import profilePhoto from "./assets/profile.png";
import { STUDENT, PROJECTS, EDUCATION, CERTIFICATIONS, RESUME_URL } from "./data/portfolio";

const nav = ["About", "Skills", "Projects", "Open source", "Experience", "Contact"];
const skills = ["Java", "Spring Boot", "JavaScript", "React", "HTML & CSS", "MySQL", "Git & GitHub", "REST APIs"];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("portfolio-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
    catch { return "light"; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#101713" : "#f4f5ef");
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* Theme still works when storage is unavailable. */ }
  }, [theme]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(form.get("subject")));
    const body = encodeURIComponent(`From: ${form.get("name")} (${form.get("email")})\n\n${form.get("message")}`);
    window.location.href = `mailto:${STUDENT.email}?subject=${subject}&body=${body}`;
    setFormState("Your email app should open with this message ready to send.");
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Bhuvan Kunte, home"><span className="mark">BK</span><span>Bhuvan Kunte<span className="wordmark-dot">.</span></span></a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
        {nav.map((item) => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <a className="nav-resume" href={RESUME_URL} target="_blank" rel="noreferrer">Résumé ↗</a>
      </nav>
      <button className="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}><span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span></button>
    </header>

    <main id="main">
      <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="status-dot" /> {STUDENT.availability}</p>
          <h1 id="hero-title">Building useful software,<br /><em>one thoughtful detail</em> at a time.</h1>
          <p className="hero-intro">I’m <strong>{STUDENT.name}</strong>, a software engineer focused on building dependable web applications with Java, Spring Boot and modern frontend tools.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">View projects <span aria-hidden="true">↘</span></a><a className="button button-quiet" href="#contact">Contact me <span aria-hidden="true">↗</span></a></div>
          <div className="hero-socials"><a href={STUDENT.social.github} target="_blank" rel="noreferrer">GitHub ↗</a><span>·</span><a href={STUDENT.social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><span>·</span><span>{STUDENT.location}</span></div>
        </div>
        <div className="hero-visual reveal" aria-label="Profile portrait">
          <div className="portrait-frame"><img src={profilePhoto} alt="Portrait of Bhuvan V Kunte" /><span className="portrait-index">01 / ENGINEER</span></div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="hero-note"><span className="note-symbol">✳</span><span>Thoughtful systems.<br />Human outcomes.</span></div>
        </div>
        <a href="#about" className="scroll-cue"><span />Scroll to explore</a>
      </section>

      <section className="section-wrap section-block" id="about">
        <SectionLabel number="01" title="A little about me" />
        <div className="about-grid"><h2>Curious by nature.<br /><em>Engineer by craft.</em></h2><div className="prose"><p>I’m a full stack developer based in Bangalore with a focus on clean, scalable web applications. My work spans responsive interfaces with React and backend applications using Java and Spring Boot.</p><p>I’m especially interested in backend engineering, API design, data modeling and the small product decisions that make software feel intuitive. My goal is to join a collaborative engineering team, contribute to useful products, and keep growing through meaningful problems.</p><p className="text-note">Currently exploring opportunities in software engineering.</p></div></div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionLabel number="02" title="Tools of the trade" />
        <div className="section-heading-row"><h2>Technical <em>toolkit</em></h2><p>Technologies I use to shape ideas into working products.</p></div>
        <div className="skill-grid">{skills.map((skill, i) => <div className="skill-card" key={skill}><span className="skill-number">0{i + 1}</span><span>{skill}</span><span className="skill-arrow" aria-hidden="true">↗</span></div>)}</div>
      </section>

      <section className="section-wrap section-block" id="projects">
        <SectionLabel number="03" title="Selected work" />
        <div className="section-heading-row"><h2>Projects with <em>purpose</em></h2><p>Academic and personal builds that put engineering fundamentals into practice.</p></div>
        <div className="project-grid">{PROJECTS.map((project, i) => <article className="project-card" key={project.id}>
          <div className={`project-art art-${i + 1}`} aria-hidden="true"><div className="art-window"><div className="window-bar"><span/><span/><span/><i>{i === 0 ? "atelier / storefront" : i === 1 ? "talent / dashboard" : "students / records"}</i></div><div className="art-content"><div className="art-side"/><div className="art-lines"><b/><b/><b/><b/></div><div className="art-panel"/></div></div><span className="project-index">0{i + 1}</span></div>
          <div className="project-body"><div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tech-list">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-links"><span className="link-placeholder" title="Add a repository URL when available">Repository link to add ↗</span>{project.liveDemo ? <a href={project.liveDemo} target="_blank" rel="noreferrer">Live demo ↗</a> : <span className="link-placeholder">Live demo unavailable</span>}</div></div>
        </article>)}</div>
        <p className="section-footnote">Project summaries are based on the available portfolio information. Add repository or demo URLs to make each project directly reviewable.</p>
      </section>

      <section className="section-wrap section-block" id="open-source">
        <SectionLabel number="04" title="Open source" />
        <div className="opensource-card"><div className="open-icon" aria-hidden="true">⌘</div><div><h2>Contribute in the open.</h2><p>Public pull requests and contribution details haven’t been added yet. Visit my GitHub profile for the current public activity.</p><a className="text-link" href={STUDENT.social.github} target="_blank" rel="noreferrer">Explore GitHub profile <span aria-hidden="true">↗</span></a></div><span className="open-label">CONTRIBUTIONS<br />TO BE ADDED</span></div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionLabel number="05" title="Experience & education" />
        <div className="section-heading-row"><h2>Learning in <em>practice</em></h2><p>Education and credentials listed from the information provided.</p></div>
        <div className="timeline"><div className="timeline-item"><span className="timeline-date">PROFESSIONAL EXPERIENCE</span><div><h3>Details to be added</h3><p>No employment or internship details have been provided yet.</p></div><span className="timeline-mark">—</span></div>
          {EDUCATION.map((item) => <div className="timeline-item" key={item.degree}><span className="timeline-date">{item.status}</span><div><h3>{item.degree}</h3><p>{item.institute} · {item.location}</p></div><span className="timeline-mark">↗</span></div>)}
          {CERTIFICATIONS.map((item) => <div className="timeline-item" key={item.title}><span className="timeline-date">CERTIFICATION</span><div><h3>{item.title}</h3><p>{item.issuer}</p></div><span className="timeline-mark">↗</span></div>)}
          <div className="timeline-item"><span className="timeline-date">ACHIEVEMENTS</span><div><h3>Details to be added</h3><p>Share verified achievements to include them here.</p></div><span className="timeline-mark">—</span></div>
        </div>
      </section>

      <section className="section-wrap contact-section section-block" id="contact">
        <SectionLabel number="06" title="Start a conversation" />
        <div className="contact-grid"><div><h2>Have a good problem<br />to <em>solve?</em></h2><p className="contact-intro">I’m open to discussing software engineering opportunities, collaborations and thoughtful projects.</p><a className="contact-email" href={`mailto:${STUDENT.email}`}>{STUDENT.email} <span aria-hidden="true">↗</span></a><div className="hero-socials"><a href={STUDENT.social.github} target="_blank" rel="noreferrer">GitHub ↗</a><span>·</span><a href={STUDENT.social.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>
          <form className="contact-form" onSubmit={sendMessage}><p className="form-caption">SEND A NOTE <span>— I’ll get back to you</span></p><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required placeholder="Name"/><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com"/><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" required placeholder="What would you like to discuss?"/><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={4} required placeholder="A little context goes a long way…"/><button className="button button-primary" type="submit">Prepare email <span aria-hidden="true">↗</span></button><p className="form-status" role="status" aria-live="polite">{formState}</p><p className="form-hint">This form opens your default email app with the message filled in.</p></form></div>
      </section>
    </main>
    <footer className="site-footer section-wrap"><a className="wordmark" href="#home"><span className="mark">BK</span><span>Bhuvan Kunte<span className="wordmark-dot">.</span></span></a><span>Designed & built with care.</span><a href="#home">Back to top ↑</a></footer>
  </>;
}

function SectionLabel({ number, title }: { number: string; title: string }) { return <div className="section-label"><span>{number}</span><span>{title}</span><i /></div>; }
