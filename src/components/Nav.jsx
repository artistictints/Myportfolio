import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio'

const THEME_KEY = 'portfolio-theme'

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // localStorage unavailable — fall back to default light theme
  }
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'light' ? '#FFF7FA' : '#231829')
    try {
      window.localStorage.setItem(THEME_KEY, theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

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
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            )}
            <span className="theme-toggle-label">{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>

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
