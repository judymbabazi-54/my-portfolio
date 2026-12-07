import React, { useState } from "react";
import Judy from "./assets/Judy.jpeg"; // <--- CHANGE THIS to your actual image file name
import {
  ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail,
  Menu, X, Monitor, Database, Smartphone, Instagram
} from "lucide-react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "UrbanStyle",
    category: "E-commerce website",
    description:
      "A fashion e-commerce experience designed to make browsing products simple, attractive and convenient.",
    stack: ["HTML", "CSS", "PHP", "MySQL", "JavaScript"],
    type: "fashion",
    link: "https://github.com/judymbabazi-54",
    action: "View project"
  },
  {
    number: "02",
    name: "Rwanda Online Bookstore",
    category: "Online shopping platform",
    description:
      "An online bookstore concept where readers can explore books and find the titles they need in one place.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    type: "books",
    link: "https://github.com/judymbabazi-54",
    action: "View project"
  },
  {
    number: "03",
    name: "E-Citizen Service Platform",
    category: "Digital public services",
    description:
      "A service-request and tracking platform concept that helps citizens submit requests and follow their progress.",
    stack: ["React", "JavaScript", "CSS"],
    type: "civic",
    link: "https://github.com/judymbabazi-54",
    action: "View project"
  }
];

const skills = [
  { icon: Code2, title: "Frontend", items: "HTML · CSS · JavaScript · React" },
  { icon: Database, title: "Backend & data", items: "PHP · MySQL" },
  { icon: Monitor, title: "Tools", items: "Git · GitHub · VS Code · Vite" },
  { icon: Smartphone, title: "Approach", items: "Responsive design · Usability · Problem solving" }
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
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:judymbabazi54@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>J<span>.</span></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "main-nav open" : "main-nav"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-topline">PORTFOLIO <span>2026 / 2027</span></div>
          <div className="hero-title-wrap">
            <p className="eyebrow">CREATIVE THINKING. PURPOSEFUL CODE.</p>
            <h1>INFORMATION 
            <br /><em>SYSTEM</em>
            <br /><em>MANAGER</em></h1>
            <p className="hero-subtitle"> &amp; WEB DEVELOPER</p>
          </div>

          <div className="hero-art" aria-label="Profile">
            {/* Your picture is added here. The CSS class 'profile-pic' will style it */}
            <img src={Judy} alt="Judy Mbabazi" className="profile-pic" />
            
            {/* I kept the abstract art here too, in case you want it. 
                If you don't want the circles and window, you can delete everything below this line until the closing </div> */}
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-window">
              <div className="window-bar"><i /><i /><i /><span>IDEA → INTERFACE</span></div>
              <div className="code-lines">
                <span className="line short" /><span className="line medium" />
                <span className="line long" /><span className="line indent" />
                <span className="line medium" /><span className="line short" />
              </div>
              <div className="art-caption">DESIGNING<br />DIGITAL EXPERIENCES</div>
            </div>
            <div className="art-stamp">THOUGHTFUL<br />BY DESIGN</div>
          </div>

          <div className="hero-bottom">
            <p>Building thoughtful digital experiences<br />one line of code at a time.</p>
            <a href="#about" className="scroll-link">SCROLL TO EXPLORE <ArrowDown size={15} /></a>
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-kicker">01 / A LITTLE INTRODUCTION</div>
          <div className="intro-grid">
            <h2>Curiosity<br />meets <em>code.</em></h2>
            <div className="intro-copy">
              <p className="lead">Hello, I'm a Software Engineer &amp; Web Developer with a passion for turning ideas into useful digital experiences.</p>
              <p>I am currently pursuing my Bachelor's degree at the University of Lay Adventists of Kigali (UNILAK). I enjoy learning new technologies, solving problems and creating websites that feel clear, modern and easy to use.</p>
              <a className="text-link" href="#projects">EXPLORE MY WORK <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="about-note">
            <span>MY APPROACH</span>
            <p>Thoughtful details. Clean interfaces. Technology with purpose.</p>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="section-kicker">02 / WHAT I WORK WITH</div>
          <div className="section-heading-row">
            <h2>Tools of the<br /><em>trade.</em></h2>
            <p>My toolkit keeps growing as I learn, build and explore new ways to create better digital solutions.</p>
          </div>
          <div className="skills-grid">
            {skills.map(({ icon: Icon, title, items }, index) => (
              <article className="skill-card" key={title}>
                <span className="skill-number">0{index + 1}</span>
                <Icon size={25} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading-row projects-heading">
            <h2>Made with<br /><em>intention.</em></h2>
            <p>A selection of academic and personal projects that reflect my interest in practical, user-focused software.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <div className={`project-visual ${project.type}`}>
                  <div className="mock-browser">
                    <div className="mock-top"><b /><b /><b /><span>{project.name}</span></div>
                    {project.type === "fashion" && (
                      <div className="fashion-preview"><small>NEW COLLECTION</small><strong>STYLE<br />YOUR<br /><i>STORY.</i></strong><div className="fashion-shape" /></div>
                    )}
                    {project.type === "books" && (
                      <div className="books-preview"><small>READ • DISCOVER • GROW</small><strong>Find your<br /><i>next chapter.</i></strong><div className="book-stack"><b /><b /><b /></div></div>
                    )}
                    {project.type === "civic" && (
                      <div className="civic-preview"><small>PUBLIC SERVICES / MADE SIMPLE</small><strong>Your services.<br /><i>One place.</i></strong><div className="service-tiles"><b /><b /><b /></div></div>
                    )}
                  </div>
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>{project.number} / {project.category}</span><span>CASE STUDY</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a href={project.link} target="_blank" rel="noreferrer" className="project-link">{project.action} <ArrowUpRight size={16} /></a>
                </div>
              </article>
            ))}
          </div>
          <p className="project-footnote">Project links are placeholders. Replace each GitHub link with your own repository or live demo.</p>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-kicker">04 / LET'S CONNECT</div>
          <div className="contact-layout">
            <div>
              <h2>Have an idea?<br /><em>Let's build it.</em></h2>
              <p className="contact-copy">I'm open to learning opportunities, collaborations and conversations about building useful digital products.</p>
              <a className="email-link" href="mailto:judymbabazi54@gmail.com"><Mail size={17} /> judymbabazi54@gmail.com</a>
              <div className="social-links">
                <a href="https://github.com/judymbabazi-54" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
                <a href="https://www.instagram.com/mbabazi.judy?lqvp=bXBsOGxqb2JxYWli&utm_source=qr" target="_blank" rel="noreferrer"><Instagram size={17} /> Instagram <ArrowUpRight size={14} /></a>
                <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContact}>
              <label>Your name<input name="name" type="text" placeholder="Name" required /></label>
              <label>Your email<input name="email" type="email" placeholder="Email address" required /></label>
              <label>Your message<textarea name="message" rows="4" placeholder="Tell me about your idea..." required /></label>
              <button className="submit-button" type="submit">SEND A MESSAGE <ArrowUpRight size={16} /></button>
              <small>This form opens your email application.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-mark" href="#home">J.</a>
        <span>DESIGNED WITH PURPOSE · BUILT WITH CODE</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;