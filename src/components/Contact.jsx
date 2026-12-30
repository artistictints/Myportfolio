import { useRef, useState } from 'react'
import { profile } from '../data/portfolio'
import { useReveal } from './useReveal'
import CopyEmailButton from './CopyEmailButton'

export default function Contact() {
  const ref = useRef(null)
  useReveal(ref)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !email || !message) {
      setStatus({ type: 'error', text: 'Please fill in all fields so I know how to reach you.' })
      return
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(
      `Hi Manasi,\n\n${message}\n\n---\nName: ${name}\nEmail: ${email}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus({ type: 'ok', text: 'Your email draft is ready in your mail app.' })
  }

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

        <div className="contact-right reveal reveal-delay-2">
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label className="field-label" htmlFor="name">Your name</label>
              <input
                className="field-input"
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={onChange}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="email">Email address</label>
              <input
                className="field-input"
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="message">What do you have in mind?</label>
              <textarea
                className="field-input textarea"
                id="message"
                name="message"
                placeholder="Tell me about the opportunity, project, or just say hello..."
                value={form.message}
                onChange={onChange}
              />
            </div>
            <div className="contact-form-actions">
              <button type="submit" className="btn btn-primary">
                <span>Create email draft</span>
                <span className="btn-arrow" aria-hidden="true" />
              </button>
              <p className="contact-form-note">This opens your mail app with a pre-filled message. No data is stored.</p>
            </div>
            {status && (
              <p className={`form-status form-status-${status.type}`} role="status">
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
