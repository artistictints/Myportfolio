import { useRef } from 'react'
import { profile } from '../data/portfolio'
import { useReveal } from './useReveal'
import CopyEmailButton from './CopyEmailButton'

export default function Contact() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="section contact" id="contact" ref={ref} aria-label="Contact">
      <div className="wrap contact-grid">
        <div className="contact-left">
          <p className="section-label reveal">Chapter 5</p>
          <h2 className="section-heading reveal reveal-delay-1">
            Let&apos;s build
            <br />
            <span className="accent">something meaningful.</span>
          </h2>
          <p className="section-intro reveal reveal-delay-2">
            Whether it&apos;s an opportunity, a collaboration, or just a hello — I&apos;d love to hear from you.
          </p>

          <div className="contact-channels reveal reveal-delay-3">
            <div className="contact-email-row">
              <a className="contact-channel" href={`mailto:${profile.email}`}>
                <span className="contact-channel-label">Email</span>
                <span className="contact-channel-value">{profile.email}</span>
              </a>
              <CopyEmailButton />
            </div>

            <div className="contact-socials">
              <a className="social-link" href={profile.socials.linkedin} target="_blank" rel="noreferrer">
                <span className="social-link-label">LinkedIn</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.4"/></svg>
              </a>
              <a className="social-link" href={profile.socials.github} target="_blank" rel="noreferrer">
                <span className="social-link-label">GitHub</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.4"/></svg>
              </a>
              <a className="social-link" href={profile.socials.instagram} target="_blank" rel="noreferrer">
                <span className="social-link-label">Instagram</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.4"/></svg>
              </a>
            </div>

            <a className="btn btn-outline contact-resume" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <span>Download Resume</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
