import { useState } from 'react'
import { certificates, contact, education, projects, skills } from './data.js'

const sections = ['About', 'Projects', 'Skills', 'Experience', 'Contact']

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="logo" href="#top">Venkata Kiran</a>
        <button
          type="button"
          className="menu-button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Main">
          {sections.map((name) => (
            <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)}>{name}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Project({ project }) {
  const { name, date, text, tech, image, imageAlt, link } = project

  return (
    <li className={image ? 'project featured' : 'project'}>
      {image && <img src={image} alt={imageAlt} width="1280" height="720" />}
      <div>
        <p className="date">{date}</p>
        <h3>{name}</h3>
        <p>{text}</p>
        <p className="tech">{tech.join(', ')}</p>
        {link && <a href={link} aria-label={`See the ${name} code on GitHub`}>See the code</a>}
      </div>
    </li>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="intro wrap">
          <h1>Nadella <span>Venkata Kiran</span></h1>
          <p>I build Python and React projects, and I test websites and apps.</p>
          <div className="actions">
            <a className="button" href="#projects">See my projects</a>
            <a className="button outline" href={`mailto:${contact.email}`}>Email me</a>
          </div>
        </section>

        <section id="about" className="wrap split">
          <h2>About</h2>
          <div>
            <p>
              I finished my degree in Computer Science (AI/ML) in 2025. Since March 2025 I have worked in
              software testing, both manual and automated, on web and Windows apps.
            </p>
            <p>
              I also build my own projects. The latest is Marginalia, which answers questions from your
              documents and shows where each answer came from.
            </p>
            <h3 className="sub">Education</h3>
            <ul className="rows">
              {education.map(([course, school, detail]) => (
                <li key={course}><strong>{course}</strong><span>{school}</span><span>{detail}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" className="wrap">
          <h2>Projects</h2>
          <ul className="projects">
            {projects.map((project) => <Project key={project.name} project={project} />)}
          </ul>
        </section>

        <section id="skills" className="wrap split">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map(([group, list]) => (
              <div key={group}><dt>{group}</dt><dd>{list}</dd></div>
            ))}
          </dl>
        </section>

        <section id="experience" className="wrap split">
          <h2>Experience</h2>
          <div>
            <ul className="rows">
              <li>
                <strong>Software testing</strong>
                <span>Since March 2025</span>
                <span>Manual and automation testing of web and Windows apps.</span>
              </li>
              <li>
                <strong>Personal projects</strong>
                <span>Since 2023</span>
                <span>AI, machine learning and website projects, listed above.</span>
              </li>
              <li>
                <strong>National Service Scheme volunteer</strong>
                <span>Blood donation camp and community service.</span>
              </li>
            </ul>
            <h3 className="sub">Certificates</h3>
            <ul className="plain">
              {certificates.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section id="contact" className="wrap split">
          <h2>Contact</h2>
          <div>
            <p>Have a website to build or test, or files to clean up? Tell me what you need.</p>
            <ul className="plain contact">
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></li>
              <li><a href={contact.github}>GitHub</a></li>
              <li><a href={contact.linkedin}>LinkedIn</a></li>
              <li>{contact.place}</li>
            </ul>
          </div>
        </section>
      </main>
      <footer className="wrap">© {new Date().getFullYear()} Nadella Venkata Kiran</footer>
    </>
  )
}
