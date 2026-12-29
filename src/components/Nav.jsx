import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
  }, [open])

  const go = (href) => {
    setOpen(false)
    // allow menu close then scroll
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="nav-inner">
        <a className="wordmark" href="#home" aria-label="Go to top" onClick={(e) => { e.preventDefault(); go('#home') }}>
          <span className="wordmark-mark" aria-hidden="true">M</span>
          <span className="wordmark-name">Manasi<span className="wordmark-dot">.</span></span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} className="nav-link" href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-resume" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Resume
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
          <button
            className={`menu-toggle ${open ? 'is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${open ? 'is-open' : ''}`} id="mobile-nav" aria-hidden={!open}>
        <div className="mobile-nav-inner">
          <p className="mobile-nav-label">Navigation</p>
          <nav className="mobile-nav-links" aria-label="Mobile">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                className="mobile-nav-link"
                href={l.href}
                onClick={(e) => { e.preventDefault(); go(l.href) }}
                style={{ '--i': i }}
              >
                <span className="mobile-nav-number">0{i + 1}</span>
                <span className="mobile-nav-text">{l.label}</span>
              </a>
            ))}
          </nav>
          <div className="mobile-nav-foot">
            <a className="mobile-nav-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="mobile-nav-socials">
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
