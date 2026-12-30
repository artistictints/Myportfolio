import { useRef } from 'react'
import { profile, projects, skillGroups } from '../data/portfolio'
import { useReveal } from './useReveal'
import CopyEmailButton from './CopyEmailButton'

const REPO_COUNT = projects.reduce((n, p) => n + (p.repositories?.length || (p.github ? 1 : 0)), 0)
const SKILL_COUNT = skillGroups.reduce((n, g) => n + g.items.length, 0)

export default function RecruiterStrip() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="quickscan" ref={ref} aria-label="At a glance for recruiters">
      <div className="wrap">
        <div className="quickscan-head">
          <p className="quickscan-label">
            <span className="quickscan-dot" aria-hidden="true" />
            Recruiter quick scan
          </p>
          <button type="button" className="quickscan-print" onClick={() => window.print()} title="Print or save this portfolio as a PDF">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 8V3h10v5M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <rect x="7" y="14" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>Save as PDF</span>
          </button>
        </div>

        <div className="quickscan-grid">
          <div className="quickscan-card">
            <span className="quickscan-kicker">Currently</span>
            <p className="quickscan-value">
              {profile.current.title} <span className="quickscan-accent">@ {profile.current.company}</span>
            </p>
            <span className="quickscan-sub">{profile.current.period}</span>
          </div>

          <div className="quickscan-card">
            <span className="quickscan-kicker">Focus</span>
            <p className="quickscan-value">{profile.role}</p>
            <span className="quickscan-sub">{profile.secondaryRole}</span>
          </div>

          <div className="quickscan-card">
            <span className="quickscan-kicker">In this portfolio</span>
            <p className="quickscan-value">
              {projects.length} case studies <span className="quickscan-accent">· {REPO_COUNT} repos</span>
            </p>
            <span className="quickscan-sub">{SKILL_COUNT} skills across {skillGroups.length} areas</span>
          </div>

          <div className="quickscan-card quickscan-card-contact">
            <span className="quickscan-kicker">Reach me</span>
            <a className="quickscan-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmailButton compact />
          </div>
        </div>
      </div>
    </section>
  )
}
