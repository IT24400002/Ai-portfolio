import portfolio from "./data/portfolio.json";
import ChatWidget from "./components/ChatWidget.jsx";

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 16 16"
      fill="none"
    >
      {diagonal ? (
        <path d="M4 12 12 4M5 4h7v7" />
      ) : (
        <path d="M2.5 8h10m-4-4 4 4-4 4" />
      )}
    </svg>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const { profile, skills, services, projects, contact } = portfolio;

  return (
    <>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="wordmark" href="#home" aria-label={`${profile.name}, home`}>
            <span className="wordmark-mark">AI</span>
            <span>{profile.name}</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              <span>Building practical AI experiences</span>
            </div>
            <p className="hero-kicker">Hello, I&apos;m</p>
            <h1>
              {profile.name}
              <span className="hero-title">{profile.title}</span>
            </h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <div className="hero-stack">
              <span>Focused on</span>
              <div className="stack-tags">
                <span>Conversational AI</span>
                <span>Useful experiences</span>
                <span>Reliable answers</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="AI conversation preview">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="visual-glow" />
            <div className="visual-card">
              <div className="visual-card-top">
                <span className="assistant-avatar">✳</span>
                <div>
                  <strong>Portfolio assistant</strong>
                  <span className="online-status">Online · ready to help</span>
                </div>
                <span className="visual-menu">•••</span>
              </div>
              <div className="visual-conversation">
                <div className="mini-bubble mini-user">
                  What kind of AI assistants do you build?
                </div>
                <div className="mini-answer">
                  <span className="mini-spark">✳</span>
                  <p>
                    I can help visitors understand your services, projects, and
                    the tools you use.
                  </p>
                </div>
                <div className="mini-input">
                  <span>Ask about my work...</span>
                  <span className="mini-send">↑</span>
                </div>
              </div>
            </div>
            <div className="floating-note note-top">
              <span className="note-icon">✦</span>
              <span>Grounded in your content</span>
            </div>
            <div className="floating-note note-bottom">
              <span className="note-pulse" />
              <span>Human-centered AI</span>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" /> Scroll to explore
          </a>
        </section>

        <section className="about section-shell section-space" id="about">
          <SectionHeading eyebrow="A little about me" title="AI with a human point of view." />
          <div className="about-layout">
            <div className="about-copy">
              <p className="about-lead">{profile.about}</p>
              <p>{profile.approach}</p>
              <div className="interest-list">
                {profile.interests.map((interest) => (
                  <span className="interest-pill" key={interest}>
                    <span>↗</span> {interest}
                  </span>
                ))}
              </div>
            </div>
            <div className="skills-panel">
              <div className="panel-heading">
                <span className="panel-icon">⌘</span>
                <div>
                  <span className="eyebrow">My toolkit</span>
                  <h3>Technologies I work with</h3>
                </div>
              </div>
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <div className="skill-item" key={skill}>
                    <span className={`skill-symbol symbol-${index % 4}`}>
                      {["◈", "⌘", "✳", "▱"][index % 4]}
                    </span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
              <p className="skills-note">
                This list reflects the stack used for this portfolio. Update it
                with your own skills in the portfolio data.
              </p>
            </div>
          </div>
        </section>

        <section className="services section-shell section-space" id="services">
          <SectionHeading
            eyebrow="What I can help with"
            title="AI that solves real problems."
            description="Thoughtful chatbot and automation experiences, built around how people actually work."
          />
          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-topline">
                  <span className="service-number">0{index + 1}</span>
                  <span className={`service-icon service-icon-${index + 1}`}>
                    {["✳", "◉", "▤", "↗"][index]}
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="card-arrow">
                  <ArrowIcon diagonal />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-shell section-space" id="projects">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects & experiments."
            description="A growing collection of practical AI work and the ideas behind it."
          />
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className={`project-art project-art-${index + 1}`}>
                  <div className="project-art-window">
                    <div className="project-art-bar">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="project-art-chat">
                      <span className="art-line art-line-short" />
                      <span className="art-line art-line-long" />
                      <span className="art-line art-line-medium" />
                      <span className="art-reply">✳</span>
                    </div>
                  </div>
                  <span className="project-art-label">AI / 0{index + 1}</span>
                </div>
                <div className="project-info">
                  <div className="project-heading">
                    <div>
                      <span className="project-type">Portfolio project</span>
                      <h3>{project.name}</h3>
                    </div>
                    <ArrowIcon diagonal />
                  </div>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <div className="technology-tags">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.githubUrl ? (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">
                          GitHub <ArrowIcon diagonal />
                        </a>
                      ) : (
                        <span className="placeholder-link">Add GitHub link</span>
                      )}
                      {project.liveUrl ? (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          Live demo <ArrowIcon diagonal />
                        </a>
                      ) : (
                        <span className="placeholder-link">Add live demo</span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="project-note">
            More projects will appear here as you add them to your portfolio data.
          </p>
        </section>

        <section className="contact section-shell section-space" id="contact">
          <div className="contact-card">
            <div className="contact-orb" />
            <div className="contact-content">
              <span className="eyebrow">Have a project in mind?</span>
              <h2>Let&apos;s make something useful with AI.</h2>
              <p>
                Tell me what you&apos;re working on. We can explore whether an AI
                assistant is the right fit.
              </p>
              <a className="button button-primary" href={`mailto:${contact.email}`}>
                Start a conversation <ArrowIcon diagonal />
              </a>
            </div>
            <div className="contact-links">
              <a href={`mailto:${contact.email}`}>
                Email <span>{contact.email}</span> <ArrowIcon diagonal />
              </a>
              <a href={contact.github} target="_blank" rel="noreferrer">
                GitHub <span>github.com/your-username</span> <ArrowIcon diagonal />
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <span>linkedin.com/in/your-profile</span> <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-shell">
          <a className="wordmark" href="#home">
            <span className="wordmark-mark">AI</span>
            <span>{profile.name}</span>
          </a>
          <p>Designed with curiosity. Built for useful conversations.</p>
          <a href="#home" className="back-top">
            Back to top ↑
          </a>
        </div>
      </footer>

      <ChatWidget />
    </>
  );
}

export default App;
