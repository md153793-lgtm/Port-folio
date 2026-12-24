import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

const profile = {
  name: 'Mai Jock Dup',
  role: 'Full-Stack Developer',
  email: 'dupmai3@email.com',
  location: 'Juba, South Sudan',
  github: 'https://github.com/md153793-lgtm',
  linkedin: 'https://www.linkedin.com/in/mai-dup-2661a8383/',
};

const skills = [
  { name: 'Python', group: 'Backend', level: 'Advanced' },
  { name: 'Django', group: 'Backend', level: 'Advanced' },
  { name: 'REST APIs', group: 'Backend', level: 'Proficient' },
  { name: 'JavaScript', group: 'Frontend', level: 'Proficient' },
  { name: 'React', group: 'Frontend', level: 'Proficient' },
  { name: 'HTML & CSS', group: 'Frontend', level: 'Proficient' },
  { name: 'PostgreSQL', group: 'Data', level: 'Proficient' },
  { name: 'Database Design', group: 'Data', level: 'Proficient' },
  { name: 'Machine Learning', group: 'AI & Data', level: 'Intermediate' },
  { name: 'Artificial Intelligence', group: 'AI & Data', level: 'Working knowledge' },
  { name: 'Git & GitHub', group: 'Tools', level: 'Proficient' },
  { name: 'Team Leadership', group: 'Professional', level: 'Experienced' },
];

const projects = [
  {
    id: 'weather', number: '01', title: 'Weather Dashboard', type: 'Frontend',
    description: 'A responsive weather experience with location search, current conditions, forecasts and data visualisations.',
    stack: ['React', 'JavaScript', 'Weather API', 'Charts'],
    visual: 'weather', label: 'LIVE WEATHER / DATA',
    href: null,
  },
  {
    id: 'school', number: '02', title: 'School Management Platform', type: 'Full stack',
    description: 'A school operations concept bringing student records, finance, communication and administration into one platform.',
    stack: ['Python', 'Django', 'React', 'PostgreSQL'],
    visual: 'school', label: 'EDUCATION / OPERATIONS',
    href: 'https://github.com/md153793-lgtm/school',
  },
  {
    id: 'portfolio', number: '03', title: 'Developer Portfolio', type: 'Frontend',
    description: 'A personal portfolio focused on clear storytelling, accessible interactions and a responsive visual system.',
    stack: ['React', 'CSS', 'GitHub Pages'],
    visual: 'portfolio', label: 'DESIGN / DEVELOPMENT',
    href: null,
  },
  {
    id: 'api', number: '04', title: 'Data-driven Web Applications', type: 'Backend',
    description: 'Backend development with structured databases, API integration, validation and maintainable application logic.',
    stack: ['Python', 'Django', 'REST', 'SQL'],
    visual: 'api', label: 'BACKEND / DATA',
    href: null,
  },
];

const groups = ['All', 'Full stack', 'Frontend', 'Backend'];

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    external: <><path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.2 13.2 0 0 0-6.9 0C5.4 1.1 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>,
  };
  return <svg {...common}>{paths[name] || paths.arrow}</svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [darkMode, setDarkMode] = useState(() => {
    try { return window.localStorage.getItem('mai-portfolio-theme') === 'dark'; }
    catch { return false; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
    try { window.localStorage.setItem('mai-portfolio-theme', darkMode ? 'dark' : 'light'); }
    catch { /* Storage can be unavailable in private browsing. */ }
  }, [darkMode]);

  const visibleProjects = useMemo(
    () => filter === 'All' ? projects : projects.filter((project) => project.type === filter),
    [filter]
  );

  const closeMenu = () => setMenuOpen(false);
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    closeMenu();
  };

  const sendMessage = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get('name')}`);
    const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Mai Jock Dup home">
            <span className="brand-mark">M<span>.</span></span>
            <span className="brand-name">MAI JOCK DUP</span>
          </a>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {['About', 'Expertise', 'Work', 'Contact'].map((item) => (
              <button key={item} type="button" onClick={() => scrollTo(item.toLowerCase())}>{item}</button>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="theme-button" type="button" onClick={() => setDarkMode((value) => !value)} aria-label={`Switch to ${darkMode ? 'light' : 'dark'} theme`}>
              <Icon name={darkMode ? 'sun' : 'moon'} size={17} />
            </button>
            <a className="nav-cta" href={`mailto:${profile.email}`}>Let's talk <Icon name="arrow" size={15} /></a>
            <button className="menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
              <Icon name={menuOpen ? 'close' : 'menu'} size={21} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="eyebrow"><span className="status-dot" /> OPEN TO COLLABORATION</div>
              <p className="hero-kicker">HELLO, I'M</p>
              <h1>Mai Jock <span>Dup.</span></h1>
              <h2>Building useful digital products<br className="desktop-break" /> with <em>thoughtful technology.</em></h2>
              <p className="hero-description">I'm a full-stack developer focused on Python, Django and modern web technologies. I turn complex ideas into practical, reliable digital experiences.</p>
              <div className="hero-actions">
                <button className="button button-primary" type="button" onClick={() => scrollTo('work')}>Explore my work <Icon name="arrow" size={17} /></button>
                <a className="text-link" href={`mailto:${profile.email}`}>Get in touch <span>↗</span></a>
              </div>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
                <span className="social-divider" />
                <span className="location"><Icon name="pin" size={15} /> {profile.location}</span>
              </div>
            </div>
            <div className="hero-art" aria-label="Developer profile illustration">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="hero-monogram"><span>M</span><small>FULL-STACK<br />DEVELOPER</small></div>
              <div className="floating-card card-code"><span className="card-dot" /> <span>python</span><strong>def build_ideas():</strong><code>&nbsp;&nbsp;return "impact"</code></div>
              <div className="floating-card card-stack"><span className="stack-label">CORE STACK</span><div><b>Py</b><b>D</b><b>R</b><b>SQL</b></div><small>Python · Django · React · Data</small></div>
              <div className="art-caption">IDEAS INTO<br /><strong>WORKING SOFTWARE.</strong></div>
            </div>
          </div>
          <div className="hero-bottom container"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 — 04</span></div>
        </section>

        <section className="intro-strip" aria-label="Professional summary">
          <div className="container intro-grid">
            <p>SOFTWARE DEVELOPMENT</p><span>✳</span><p>DATABASE ENGINEERING</p><span>✳</span><p>AI & MACHINE LEARNING</p><span>✳</span><p>TECHNICAL EDUCATION</p>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container two-column">
            <div className="section-heading">
              <span className="section-index">01 / ABOUT</span>
              <h2>Curiosity drives<br /><em>better solutions.</em></h2>
              <p className="heading-note">A developer with a teacher's mindset: understand the problem, make the complex clear, and build with purpose.</p>
            </div>
            <div className="about-content">
              <p className="lead-copy">I am a Computer Science degree holder and full-stack developer who enjoys designing and building complete web applications — from intuitive interfaces to dependable backend systems.</p>
              <p>My preferred backend toolkit is Python and Django. I also work with React, JavaScript, relational databases and modern development practices. My interests extend into artificial intelligence and machine learning, with intermediate-level machine learning knowledge.</p>
              <p>Alongside technology, I bring more than five years of experience teaching Secondary Advanced Mathematics. That experience has strengthened my analytical thinking, communication and ability to lead teams through challenging problems.</p>
              <div className="about-facts">
                <div><strong>5+ years</strong><span>Teaching experience</span></div>
                <div><strong>Python + Django</strong><span>Preferred development stack</span></div>
                <div><strong>End to end</strong><span>Frontend to database</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="container">
            <div className="section-topline"><span className="section-index">02 / EXPERTISE</span><span className="section-aside">TOOLS I USE TO MAKE THINGS WORK</span></div>
            <div className="expertise-heading"><h2>Strong foundations.<br /><em>Practical execution.</em></h2><p>My toolkit spans the full development cycle, with a focus on maintainable systems and clear user experiences.</p></div>
            <div className="skills-grid">
              {['Frontend', 'Backend', 'Data', 'AI & Data', 'Tools', 'Professional'].map((group, index) => (
                <article className="skill-card" key={group}>
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{group === 'AI & Data' ? 'AI & machine learning' : group === 'Professional' ? 'Ways of working' : group === 'Data' ? 'Databases & data' : group}</h3>
                  <div className="skill-tags">{skills.filter((skill) => skill.group === group).map((skill) => <span key={skill.name}>{skill.name}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="container">
            <div className="section-topline"><span className="section-index">03 / SELECTED WORK</span><span className="section-aside">A SNAPSHOT OF MY BUILDING INTERESTS</span></div>
            <div className="work-heading"><div><h2>Selected work &<br /><em>technical explorations.</em></h2></div><p>Projects and application concepts across frontend experiences, backend services and full-stack systems.</p></div>
            <div className="filter-row" role="group" aria-label="Filter projects">
              {groups.map((group) => <button key={group} type="button" className={filter === group ? 'active' : ''} onClick={() => setFilter(group)}>{group}</button>)}
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project) => (
                <article className="project-card" key={project.id}>
                  <div className={`project-visual visual-${project.visual}`}>
                    <div className="visual-top"><span>{project.label}</span><span>{project.number}</span></div>
                    {project.visual === 'weather' && <div className="weather-ui"><span>WEATHER / TODAY</span><strong>24°</strong><p>Partly cloudy&nbsp; · &nbsp;Juba</p><div className="weather-bars"><i/><i/><i/><i/><i/><i/></div></div>}
                    {project.visual === 'school' && <div className="school-ui"><div className="school-sidebar"><b>BA</b><i/><i/><i/><i/></div><div className="school-main"><small>OVERVIEW / DASHBOARD</small><strong>School operations</strong><div className="school-stats"><i/><i/><i/></div><div className="school-chart"/></div></div>}
                    {project.visual === 'portfolio' && <div className="portfolio-ui"><span>PORTFOLIO / 2026</span><strong>Design.<br/>Develop.<br/><em>Deliver.</em></strong><div className="portfolio-ui-line"/></div>}
                    {project.visual === 'api' && <div className="api-ui"><span>API RESPONSE / 200 OK</span><pre>{'{'}<br/>&nbsp; "status": "success",<br/>&nbsp; "data": [<br/>&nbsp;&nbsp; {'{'} "id": 1 {'}'},<br/>&nbsp;&nbsp; {'{'} "id": 2 {'}'}<br/>&nbsp; ]<br/>{'}'}</pre></div>}
                  </div>
                  <div className="project-info"><div className="project-meta"><span>{project.type}</span><span>{project.number} / 04</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    {project.href && <a className="project-link" href={project.href} target="_blank" rel="noreferrer">View repository <Icon name="external" size={14}/></a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section approach-section">
          <div className="container approach-layout">
            <div><span className="section-index">HOW I WORK</span><h2>Good software is<br /><em>built with intention.</em></h2></div>
            <div className="approach-list">
              <div><span>01</span><div><h3>Understand first</h3><p>Clarify the real need, users and constraints before choosing a technical solution.</p></div></div>
              <div><span>02</span><div><h3>Build thoughtfully</h3><p>Keep architecture clear, data structured and interfaces simple to use.</p></div></div>
              <div><span>03</span><div><h3>Improve continuously</h3><p>Test, learn from feedback and refine the product as requirements evolve.</p></div></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy"><span className="section-index">04 / CONTACT</span><h2>Have a good idea?<br /><em>Let's build it.</em></h2><p>I'm open to meaningful collaborations, development opportunities and conversations about technology.</p>
              <a className="contact-email" href={`mailto:${profile.email}`}><Icon name="mail" size={18}/>{profile.email}<Icon name="arrow" size={16}/></a>
              <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Icon name="external" size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="external" size={13}/></a></div>
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <p className="form-kicker">SEND A MESSAGE</p>
              <label htmlFor="name">Your name</label><input id="name" name="name" placeholder="Name" required />
              <label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" required />
              <label htmlFor="message">How can I help?</label><textarea id="message" name="message" rows="4" placeholder="Tell me a little about your project..." required />
              <button className="button button-primary" type="submit">Prepare email <Icon name="arrow" size={16}/></button>
              <small>This opens your email application with the message ready to send.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">M<span>.</span></span><span className="brand-name">MAI JOCK DUP</span></a><span>Designed & built with purpose.</span><span>© {new Date().getFullYear()} Mai Jock Dup</span></div></footer>
    </div>
  );
}

export default App;
