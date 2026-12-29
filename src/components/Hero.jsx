import { useRef } from 'react'
import { profile } from '../data/portfolio'
import { useReveal } from './useReveal'

export default function Hero() {
  const ref = useRef(null)
  useReveal(ref)

  const scrollTo = (selector) => (e) => {
    e.preventDefault()
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home" ref={ref} aria-label="Introduction">
      <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
      <div className="hero-orb hero-orb-peach" aria-hidden="true" />
      <div className="hero-grid wrap">
        <div className="hero-copy">
          <p className="hero-location reveal">
            <span className="hero-location-dot" aria-hidden="true" />
            {profile.location}
          </p>
          <p className="hero-eyebrow reveal">Hello, I&apos;m</p>
          <h1 className="hero-name reveal">
            <span className="hero-name-line">{profile.firstName}</span>
            <span className="hero-name-line hero-name-line-muted">{profile.lastName}.</span>
          </h1>
          <div className="hero-role reveal">
            <span className="hero-role-pill hero-role-main">{profile.role}</span>
            <span className="hero-role-pill hero-role-sub-pill">{profile.secondaryRole}</span>
          </div>
          <p className="hero-intro reveal">
            {profile.intro}
          </p>
          <div className="hero-cta reveal">
            <a className="btn btn-primary" href="#projects" onClick={scrollTo('#projects')}>
              Explore Projects
              <span className="btn-arrow" aria-hidden="true" />
            </a>
            <a className="btn btn-outline" href="#contact" onClick={scrollTo('#contact')}>
              Contact Me
            </a>
          </div>
          <div className="hero-current reveal">
            <span className="hero-current-label">Currently</span>
            <p className="hero-current-value">
              {profile.current.title} at <strong>{profile.current.company}</strong>
            </p>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="hero-portrait-frame">
            <div className="hero-portrait">
              <img
                src={profile.portrait}
                alt={profile.portraitAlt}
                className="hero-portrait-img"
                width="800"
                height="1000"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="hero-portrait-tag">
              <span className="hero-portrait-tag-dot" aria-hidden="true" />
              <span>Open to opportunities</span>
            </div>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#skills" aria-label="Scroll to skills section" onClick={scrollTo('#skills')}>
        <span className="hero-scroll-line" aria-hidden="true" />
        <span className="hero-scroll-text">Scroll</span>
      </a>
    </section>
  )
}
