import { profile, navLinks } from '../data/portfolio'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const year = YEAR

  const scrollTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cta">
          <p className="footer-cta-label">Ready when you are</p>
          <h2 className="footer-cta-heading">
            Let&apos;s make something
            <br />
            <span className="accent">worth building.</span>
          </h2>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-name">
              {profile.firstName}
              <span className="footer-name-dot">.</span>
            </p>
            <p className="footer-role">{profile.role}</p>
            <p className="footer-role-sub">{profile.secondaryRole}</p>
            <p className="footer-location">{profile.location}</p>
          </div>

          <div className="footer-col">
            <p className="footer-col-label">Explore</p>
            <ul className="footer-links">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="footer-link" onClick={(e) => { e.preventDefault(); document.querySelector(l.href)?.scrollIntoView({behavior:'smooth'}) }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col-label">Connect</p>
            <ul className="footer-links">
              <li><a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a></li>
              <li><a href={profile.socials.github} target="_blank" rel="noreferrer" className="footer-link">GitHub</a></li>
              <li><a href={profile.socials.instagram} target="_blank" rel="noreferrer" className="footer-link">Instagram</a></li>
              <li><a href={`mailto:${profile.email}`} className="footer-link">Email</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col-label">This portfolio</p>
            <p className="footer-note">
              Designed & built with care.
              <br />
              <span className="footer-note-muted">Engineered with curiosity & craft.</span>
            </p>
            <a className="back-to-top" href="#home" onClick={scrollTop}>
              <span className="back-to-top-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 19V5M12 5L6 11M12 5l6 6" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
              <span>Back to top</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {year} {profile.name}. All rights reserved.</p>
          <p className="footer-copy footer-copy-right">
            <span className="footer-mark" aria-hidden="true">&lt;M /&gt;</span>
            <span className="footer-made">Built with React</span>
          </p>
        </div>
      </div>

      <div className="footer-big-word" aria-hidden="true">MANASI</div>
    </footer>
  )
}
