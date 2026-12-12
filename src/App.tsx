import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, LoaderCircle, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { experience, profile, projects, skillGroups } from './portfolio';

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const external = { target: '_blank', rel: 'noreferrer' };
const mailto = `mailto:${profile.email}`;

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get('name') ?? '').trim();
    const email = String(fields.get('email') ?? '').trim();
    const message = String(fields.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setStatus({ type: 'error', message: 'Please complete all fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '8a6af768-3714-48d6-b88f-84ccf3b4397a',
          name,
          email,
          message,
          subject: `Portfolio inquiry from ${name}`,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error('Submission failed');
      }

      form.reset();
      setStatus({ type: 'success', message: 'Thanks for reaching out. Your message was sent.' });
    } catch {
      setStatus({ type: 'error', message: 'Your message could not be sent. Please try again or email me directly.' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submitMessage}>
      <div className="form-row">
        <label>
          Name
          <input name="name" autoComplete="name" placeholder="Your name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows={4} placeholder="Tell me a little about what you have in mind." required />
      </label>
      <button type="submit" className="button button-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send message'}
        {isSubmitting ? <LoaderCircle className="submit-spinner" size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
      </button>
      <div className="form-status" role="status">
        {status && <p className={status.type}>{status.message}</p>}
      </div>
    </form>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mainRef.current || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px 48px 0px' });

    mainRef.current.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function toggleTheme() {
    const nextTheme = !isDark;
    document.documentElement.classList.toggle('dark', nextTheme);
    try {
      localStorage.setItem('theme', nextTheme ? 'dark' : 'light');
    } catch {
      // Theme switching still works for the current page when storage is unavailable.
    }
    setIsDark(nextTheme);
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="container navigation" aria-label="Main navigation" onKeyDown={(event) => {
          if (event.key === 'Escape' && isMenuOpen) {
            setIsMenuOpen(false);
            document.getElementById('menu-toggle')?.focus();
          }
        }}>
          <a className="brand" href="#home" onClick={() => setIsMenuOpen(false)}>
            Phuc Ngo
          </a>
          <div className={`nav-links${isMenuOpen ? ' is-open' : ''}`} id="navigation-links">
            {sections.map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={() => setIsMenuOpen(false)}>{label}</a>
            ))}
          </div>
          <div className="nav-actions">
            <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
              {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
            <a className="button button-secondary nav-resume" href={profile.resume} {...external}>
              Résumé <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              id="menu-toggle"
              type="button"
              className="icon-button menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="navigation-links"
            >
              {isMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <main id="main" className="container" ref={mainRef}>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">Full-stack software engineer</p>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero-description">I build React and Next.js interfaces and the Node.js APIs behind them. At Digitech Solutions, I’ve worked on CMS dashboards, a drag-and-drop form builder, and inventory workflows.</p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">View projects <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
            <div className="social-links" aria-label="Find me online">
              <a href={profile.github} {...external}><FaGithub aria-hidden="true" /> GitHub</a>
              <a href={profile.linkedin} {...external}><FaLinkedin aria-hidden="true" /> LinkedIn</a>
              <a href={mailto}><Mail size={16} aria-hidden="true" /> Email</a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame">
              <img
                src="/portrait-480.webp"
                srcSet="/portrait-480.webp 480w, /portrait-800.webp 800w"
                sizes="(max-width: 376px) calc(100vw - 36px), (max-width: 720px) 340px, 356px"
                alt={profile.name}
                width={480}
                height={360}
                fetchPriority="high"
              />
            </div>
            <figcaption>{profile.location}</figcaption>
          </figure>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-title">
          <div className="section-heading" data-reveal>
            <h2 id="experience-title">Experience</h2>
          </div>
          <article className="experience">
            <div className="experience-meta" data-reveal>
              <h3>{experience.company}</h3>
              <p className="experience-role">{experience.role}</p>
              <p>{experience.dates}</p>
              <p>{experience.progression}</p>
            </div>
            <ul className="experience-work">
              {experience.contributions.map(({ title, detail }) => (
                <li key={title} data-reveal><h4>{title}</h4><p>{detail}</p></li>
              ))}
            </ul>
          </article>
        </section>

        <section id="projects" className="section" aria-labelledby="work-title">
          <div className="section-heading" data-reveal>
            <h2 id="work-title">Selected projects</h2>
            <a className="text-link section-link" href={profile.github} {...external}>More on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="project-grid">
            {projects.map(({ id, name, category, summary, detail, technologies, preview, code, demo }) => (
              <article className={`project-card${preview ? ' project-card--featured' : ''}`} key={id} data-reveal>
                {preview && (
                  <a className="project-image" href={demo} aria-label={`Open ${name} demo`} {...external}>
                    <img {...preview} loading="lazy" decoding="async" />
                  </a>
                )}
                <div className="project-content">
                  <p className="project-category">{category}</p>
                  <h3>{name}</h3>
                  <p className="project-summary">{summary}</p>
                  <p className="project-detail">{detail}</p>
                  <ul className="tags" aria-label={`${name} technologies`}>
                    {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <div className="project-links">
                    <a className="text-link" href={demo} aria-label={`View ${name} demo`} {...external}>Live demo <ArrowUpRight size={15} aria-hidden="true" /></a>
                    <a className="text-link" href={code} aria-label={`View ${name} source code on GitHub`} {...external}><FaGithub aria-hidden="true" /> Source</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title" data-reveal>
          <div>
            <h2 id="about-title">Education</h2>
          </div>
          <div className="about-copy">
            <p><strong>Industrial University of Ho Chi Minh City</strong></p>
            <p>Information Technology · 2021–2026</p>
            <a href={profile.resume} className="text-link" {...external}>Read my résumé <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <div className="section-heading" data-reveal>
            <h2 id="skills-title">Technical skills</h2>
          </div>
          <div className="stack-grid">
            {skillGroups.map(({ name, icon: StackIcon, items }) => (
              <article className="stack-card" key={name} data-reveal>
                <StackIcon size={22} aria-hidden="true" />
                <h3>{name}</h3>
                <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section" aria-labelledby="contact-title">
          <div className="contact-panel" data-reveal>
            <div>
              <h2 id="contact-title">Contact</h2>
              <p className="contact-intro">I’m interested in full-stack roles with hands-on frontend work.</p>
              <address className="contact-links">
                <a href={mailto}><Mail size={18} aria-hidden="true" /> {profile.email}</a>
                <a href={`tel:${profile.phone}`}><Phone size={18} aria-hidden="true" /> {profile.phone}</a>
              </address>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="container site-footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="text-link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </footer>
    </>
  );
}
