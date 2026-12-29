import { useRef } from 'react'
import { profile } from '../data/portfolio'
import { useReveal } from './useReveal'

export default function About() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="section about" id="about" ref={ref} aria-label="About Manasi">
      <div className="wrap about-grid">
        <div className="about-left">
          <p className="section-label reveal">About</p>
          <h2 className="section-heading reveal reveal-delay-1">
            From engineering
            <br />
            <span className="accent">to software.</span>
          </h2>
          <p className="about-lead reveal reveal-delay-2">
            {profile.tagline}
          </p>
        </div>
        <div className="about-right">
          {profile.aboutLong.map((p, i) => (
            <p className="about-text reveal" key={i} style={{ transitionDelay: `${0.1 + i * 0.1}s` }}>
              {p}
            </p>
          ))}
          <div className="about-details reveal reveal-delay-3">
            <div className="about-detail">
              <span className="about-detail-label">Name</span>
              <span className="about-detail-value">{profile.name}</span>
            </div>
            <div className="about-detail">
              <span className="about-detail-label">Based in</span>
              <span className="about-detail-value">{profile.location}</span>
            </div>
            <div className="about-detail">
              <span className="about-detail-label">Focus</span>
              <span className="about-detail-value">Software Development, AI & Engineering</span>
            </div>
            <div className="about-detail">
              <span className="about-detail-label">Currently</span>
              <span className="about-detail-value">{profile.current.title} at {profile.current.company}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
