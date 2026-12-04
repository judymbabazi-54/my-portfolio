import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Monitor,
  Database,
  Smartphone,
  Instagram,
  MessageCircle
} from "lucide-react";

import "./App.css";
import JudyPhoto from "./assets/Judy.jpeg";

const projects = [
  {
    number: "01",
    name: "UrbanStyle",
    category: "E-commerce Website",
    description:
      "A modern fashion e-commerce website designed to make online shopping simple, attractive and convenient.",
    stack: ["HTML", "CSS", "PHP", "MySQL", "JavaScript"],
    type: "fashion",
    link: "https://github.com/"
  },
  {
    number: "02",
    name: "Rwanda Online Bookstore",
    category: "Online Shopping Platform",
    description:
      "An online bookstore where readers can discover books and explore different titles in one place.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    type: "books",
    link: "https://github.com/"
  },
  {
    number: "03",
    name: "E-Citizen Service Platform",
    category: "Digital Public Services",
    description:
      "A digital platform that helps citizens submit service requests and track their progress.",
    stack: ["React", "JavaScript", "CSS"],
    type: "civic",
    link: "https://github.com/"
  }
];

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    items: "HTML · CSS · JavaScript · React"
  },
  {
    icon: Database,
    title: "Backend & Database",
    items: "PHP · MySQL"
  },
  {
    icon: Monitor,
    title: "Development Tools",
    items: "Git · GitHub · VS Code · Vite"
  },
  {
    icon: Smartphone,
    title: "Professional Skills",
    items: "Responsive Design · Problem Solving · Usability"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleContact = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `From: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">

      {/* NAVIGATION */}
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          J<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>

        {/* HOME */}
        <section className="hero" id="home">
          <div className="hero-topline">
            PORTFOLIO <span>2026 / 2027</span>
          </div>

          <div className="hero-title-wrap">
            <p className="eyebrow">
              CREATIVE THINKING. PURPOSEFUL CODE.
            </p>

            <h1>
              MBABAZI
              <br />
              <em>JUDY</em>
            </h1>

            <p className="hero-subtitle">
              SOFTWARE ENGINEER &amp; WEB DEVELOPER
            </p>
          </div>

          {/* PROFESSIONAL PHOTO */}
          <div className="hero-photo">
            <img
              src={JudyPhoto}
              alt="Mbabazi Judy - Software Engineer and Web Developer"
            />
            <span className="photo-caption">
              HELLO, I'M JUDY
            </span>
          </div>

          <div className="hero-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />

            <div className="art-window">
              <div className="window-bar">
                <i /><i /><i />
                <span>IDEA → INTERFACE</span>
              </div>

              <div className="code-lines">
                <span className="line short" />
                <span className="line medium" />
                <span className="line long" />
                <span className="line indent" />
                <span className="line medium" />
                <span className="line short" />
              </div>

              <div className="art-caption">
                DESIGNING
                <br />
                DIGITAL EXPERIENCES
              </div>
            </div>

            <div className="art-stamp">
              THOUGHTFUL
              <br />
              BY DESIGN
            </div>
          </div>

          <div className="hero-bottom">
            <p>
              Building thoughtful digital experiences
              <br />
              one line of code at a time.
            </p>

            <a href="#about" className="scroll-link">
              SCROLL TO EXPLORE <ArrowDown size={15} />
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section className="intro section-pad" id="about">
          <div className="section-kicker">
            01 / A LITTLE INTRODUCTION
          </div>

          <div className="intro-grid">
            <h2>
              Curiosity
              <br />
              meets <em>code.</em>
            </h2>

            <div className="intro-copy">
              <p className="lead">
                Hello, I'm Mbabazi Judy, a Software Engineer and Web
                Developer passionate about turning ideas into useful
                digital experiences.
              </p>

              <p>
                I am currently pursuing my Bachelor's degree in
                Information Systems Management at the University of
                Lay Adventists of Kigali (UNILAK). I enjoy learning
                new technologies, solving problems and creating
                modern, responsive and user-friendly websites.
              </p>

              <a className="text-link" href="#projects">
                EXPLORE MY WORK <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="about-note">
            <span>MY APPROACH</span>
            <p>
              Thoughtful details. Clean interfaces. Technology with purpose.
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-section section-pad" id="skills">
          <div className="section-kicker">
            02 / WHAT I WORK WITH
          </div>

          <div className="section-heading-row">
            <h2>
              Tools of the
              <br />
              <em>trade.</em>
            </h2>

            <p>
              My toolkit keeps growing as I learn, build and explore
              new ways to create better digital solutions.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map(({ icon: Icon, title, items }, index) => (
              <article className="skill-card" key={title}>
                <span className="skill-number">
                  0{index + 1}
                </span>

                <Icon size={25} strokeWidth={1.4} />

                <h3>{title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects-section section-pad" id="projects">
          <div className="section-kicker">
            03 / SELECTED WORK
          </div>

          <div className="section-heading-row projects-heading">
            <h2>
              Made with
              <br />
              <em>intention.</em>
            </h2>

            <p>
              A selection of academic and personal projects that
              reflect my interest in practical, user-focused software.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <div className={`project-visual ${project.type}`}>
                  <div className="mock-browser">
                    <div className="mock-top">
                      <b /><b /><b />
                      <span>{project.name}</span>
                    </div>

                    {project.type === "fashion" && (
                      <div className="fashion-preview">
                        <small>NEW COLLECTION</small>
                        <strong>
                          STYLE
                          <br />
                          YOUR
                          <br />
                          <i>STORY.</i>
                        </strong>
                        <div className="fashion-shape" />
                      </div>
                    )}

                    {project.type === "books" && (
                      <div className="books-preview">
                        <small>READ • DISCOVER • GROW</small>
                        <strong>
                          Find your
                          <br />
                          <i>next chapter.</i>
                        </strong>
                        <div className="book-stack">
                          <b /><b /><b />
                        </div>
                      </div>
                    )}

                    {project.type === "civic" && (
                      <div className="civic-preview">
                        <small>PUBLIC SERVICES / MADE SIMPLE</small>
                        <strong>
                          Your services.
                          <br />
                          <i>One place.</i>
                        </strong>
                        <div className="service-tiles">
                          <b /><b /><b />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span>
                      {project.number} / {project.category}
                    </span>
                    <span>CASE STUDY</span>
                  </div>

                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View project <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="project-footnote">
            Replace the example project links with your actual GitHub repositories.
          </p>
        </section>

        {/* CONTACT */}
        <section className="contact-section section-pad" id="contact">
          <div className="section-kicker">
            04 / LET'S CONNECT
          </div>

          <div className="contact-layout">
            <div>
              <h2>
                Have an idea?
                <br />
                <em>Let's build it.</em>
              </h2>

              <p className="contact-copy">
                I'm open to learning opportunities, collaborations
                and conversations about building useful digital products.
              </p>

              <a
                className="email-link"
                href="mailto:your-email@example.com"
              >
                <Mail size={17} /> your-email@example.com
              </a>

              <div className="social-links">
                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub <ArrowUpRight size={14} />
                </a>

                <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
                </a>

                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                  <Instagram size={17} /> Instagram <ArrowUpRight size={14} />
                </a>

                <a href="https://wa.me/250795555557" target="_blank" rel="noreferrer">
                  <MessageCircle size={17} /> WhatsApp <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContact}>
              <label>
                Your name
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                Your email
                <input
                  name="email"
                  type="email"
                  placeholder="Email address"
                  required
                />
              </label>

              <label>
                Your message
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell me about your idea..."
                  required
                />
              </label>

              <button className="submit-button" type="submit">
                SEND A MESSAGE <ArrowUpRight size={16} />
              </button>

              <small>
                This form opens your email application. Add your real
                email address first.
              </small>
            </form>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <a className="footer-mark" href="#home">J.</a>

        <span>DESIGNED WITH PURPOSE · BUILT WITH CODE</span>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>

    </div>
  );
}

export default App;