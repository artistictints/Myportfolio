import { useRef, useState } from 'react'
import { projects, profile } from '../data/portfolio'
import { useReveal } from './useReveal'

function ProjectMedia({ project }) {
  if (project.image) {
    return (
      <div className="project-media">
        <img src={project.image} alt={project.imageAlt} loading="eager" />
      </div>
    )
  }
  return (
    <div
      className="project-media project-media-placeholder"
      style={{ '--card-accent': project.accent || '#D2BEA2' }}
      role="img"
      aria-label={project.imageAlt}
    >
      <span className="project-media-orb" aria-hidden="true" />
      <div className="project-media-placeholder-inner">
        <span className="project-media-icon-badge">
          <CategoryIcon tag={project.tag} size={22} />
        </span>
        <span className="project-media-placeholder-title">{project.name}</span>
        <span className="project-media-placeholder-note">{project.summary}</span>
      </div>
    </div>
  )
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="project-repo-icon">
      <path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 22 12c0-5.5-4.5-10-10-10Z" />
    </svg>
  )
}

function ProjectLinks({ project }) {
  const repos = project.repositories?.length
    ? project.repositories
    : project.github
      ? [{ label: 'GitHub', url: project.github }]
      : null

  return (
    <div className="project-links">
      {repos ? (
        <div className="project-repo-group">
          <p className="project-links-label">GitHub</p>
          {repos.map((repo) => (
            <a className="text-link project-repo-link" key={repo.url} href={repo.url} target="_blank" rel="noreferrer">
              <GitHubIcon />
              <span>{repo.label}</span>
              <Arrow />
            </a>
          ))}
        </div>
      ) : null}
      {project.live && (
        <a className="text-link project-repo-link" href={project.live} target="_blank" rel="noreferrer">
          <span>Live demo</span>
          <Arrow />
        </a>
      )}
    </div>
  )
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-link-arrow">
      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function KindIcon({ kind }) {
  const common = { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true }
  if (kind === 'Professional Experience') {
    return (
      <svg {...common}><path d="M4 7h16v11H4V7Z" stroke="currentColor" strokeWidth="1.4"/><path d="M9 7V5h6v2M8 12h8" stroke="currentColor" strokeWidth="1.4"/></svg>
    )
  }
  return (
    <svg {...common}><path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 7l-2 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
  )
}

function CategoryIcon({ tag = '', size = 13 }) {
  const t = tag.toLowerCase()
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true, className: 'project-tag-icon' }
  if (t.includes('professional') || t.includes('industry') || t.includes('manufacturing')) {
    return <svg {...common}><path d="M3 20h18M5 20V9l5 3V9l5 3V4h4v16" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg>
  }
  if (t.includes('artificial intelligence') || t.includes('automation') || t.includes('llm')) {
    return <svg {...common}><path d="M12 3v3M12 18v3M4.2 7.2l2.1 1.2M17.7 15.6l2.1 1.2M3 12h3M18 12h3M4.2 16.8l2.1-1.2M17.7 8.4l2.1-1.2" stroke="currentColor" strokeWidth="1.4"/><circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.4"/></svg>
  }
  if (t.includes('robot')) {
    return <svg {...common}><rect x="5" y="7" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M9 11h.01M15 11h.01M12 4v3M8 17v2M16 17v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
  }
  if (t.includes('automotive') || t.includes('cae')) {
    return <svg {...common}><path d="M4 13l2-5h12l2 5M5 13h14v5H5v-5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><circle cx="7.5" cy="15.5" r="0.8" fill="currentColor"/><circle cx="16.5" cy="15.5" r="0.8" fill="currentColor"/></svg>
  }
  if (t.includes('full-stack') || t.includes('software') || t.includes('development')) {
    return <svg {...common}><path d="M8 9 5 12l3 3M16 9l3 3-3 3M13 8l-2 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
  }
  return <svg {...common}><circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.4"/><path d="M12 9v6M9 12h6" stroke="currentColor" strokeWidth="1.4"/></svg>
}

const FILTERS = [
  { id: 'all', label: 'All', match: () => true },
  {
    id: 'ai-software',
    label: 'AI & Software',
    match: (p) => p.kind !== 'Professional Experience' && /artificial intelligence|full-stack|development/i.test(p.tag),
  },
  {
    id: 'engineering',
    label: 'Engineering',
    match: (p) => p.kind !== 'Professional Experience' && /automotive|robotics|cae|mechanical/i.test(p.tag),
  },
  { id: 'experience', label: 'Experience', match: (p) => p.kind === 'Professional Experience' },
]

export default function Projects() {
  const ref = useRef(null)
  useReveal(ref)
  const [openId, setOpenId] = useState('artistic-tints')
  const [filter, setFilter] = useState('all')

  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id))
  const activeFilter = FILTERS.find((f) => f.id === filter) || FILTERS[0]
  const visible = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => activeFilter.match(project))

  return (
    <section className="section projects" id="projects" ref={ref} aria-label="Projects and professional experience">
      <div className="wrap">
        <div className="projects-head">
          <div>
            <p className="section-label reveal">Chapter 2</p>
            <h2 className="section-heading reveal reveal-delay-1">
              Projects &amp;
              <br />
              <span className="accent">real-world experience.</span>
            </h2>
          </div>
          <div className="projects-head-right reveal reveal-delay-2">
            <p className="section-intro">
              A mix of AI, software, robotics, automotive engineering, and industrial exposure —
              each project is a chapter of how I learn, build, and solve real problems.
            </p>
            <a className="text-link projects-github" href={profile.socials.github} target="_blank" rel="noreferrer">
              <span>GitHub profile</span>
              <Arrow />
            </a>
          </div>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by area">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`project-filter ${filter === f.id ? 'is-active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              <span>{f.label}</span>
              <span className="project-filter-count">{projects.filter(f.match).length}</span>
            </button>
          ))}
          <span className="project-filter-status" aria-live="polite">
            Showing {visible.length} of {projects.length}
          </span>
        </div>

        <div className="projects-list">
          {visible.map(({ project, index }) => {
            const isOpen = openId === project.id
            return (
              <article
                className={`project-card reveal ${isOpen ? 'is-open' : ''}`}
                key={project.id}
                style={{ transitionDelay: `${Math.min(index * 0.05, 0.25)}s` }}
              >
                <button
                  className="project-card-top"
                  onClick={() => toggle(project.id)}
                  aria-expanded={isOpen}
                  aria-controls={`project-body-${project.id}`}
                  id={`project-trigger-${project.id}`}
                >
                  <div className="project-card-left">
                    <span className="project-index">0{index + 1}</span>
                    <div className="project-card-name-wrap">
                      <div className="project-meta-line">
                        <span className={`project-kind project-kind-${(project.kind || 'Project').toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                          <KindIcon kind={project.kind} />
                          {project.kind || 'Project'}
                        </span>
                        <div className="project-cat-list">
                          {project.tag.split('|').map((part) => part.trim()).filter(Boolean).map((cat) => (
                            <span className="project-cat-chip" key={cat}>
                              <CategoryIcon tag={cat} />
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                      <h3 className="project-name">{project.name}</h3>
                      <p className="project-summary">{project.summary}</p>
                      {project.achievement && (
                        <p className="project-badge">
                          <span className="project-badge-dot" aria-hidden="true" />
                          {project.achievement}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="project-card-right">
                    <span className="project-toggle-label">{isOpen ? 'Close' : 'View case study'}</span>
                    <span className={`project-toggle-icon ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                    </span>
                  </div>
                </button>

                <div
                  className="project-body"
                  id={`project-body-${project.id}`}
                  role="region"
                  aria-labelledby={`project-trigger-${project.id}`}
                  style={{ maxHeight: isOpen ? '8000px' : '0px' }}
                >
                  <div className="project-body-inner">
                    <div className="project-body-grid">
                      <div className="project-body-main">
                        <ProjectMedia project={project} />

                        <div className="project-detail-block">
                          <p className="project-detail-label">Overview</p>
                          <p className="project-detail-text">{project.overview}</p>
                        </div>

                        <div className="project-detail-block">
                          <p className="project-detail-label">Problem / Context</p>
                          <p className="project-detail-text">{project.problem}</p>
                        </div>

                        <div className="project-detail-block">
                          <p className="project-detail-label">{project.contributions ? 'Key contributions' : 'Approach & implementation'}</p>
                          <ul className="project-approach-list">
                            {(project.contributions || project.approach || []).map((step, i) => (
                              <li key={i}>
                                <span className="project-approach-bullet" aria-hidden="true" />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="project-body-side">
                        <div className="project-meta-card">
                          <div className="project-meta-item">
                            <p className="project-detail-label">{project.kind === 'Professional Experience' ? 'Role & duration' : 'My role'}</p>
                            <p className="project-detail-text">{project.role}</p>
                            {project.period && <p className="project-period-note">{project.period}</p>}
                          </div>

                          <div className="project-meta-item">
                            <p className="project-detail-label">Technologies</p>
                            <div className="project-tech-tags">
                              {project.technologies.map((t) => (
                                <span className="project-tech-tag" key={t}>{t}</span>
                              ))}
                            </div>
                          </div>

                          {project.impact && (
                            <div className="project-meta-item">
                              <p className="project-detail-label">Results & impact</p>
                              <p className="project-detail-text">{project.impact}</p>
                            </div>
                          )}

                          {(project.repositories?.length || project.github || project.live) && (
                            <div className="project-meta-item">
                              <p className="project-detail-label">Links</p>
                              <ProjectLinks project={project} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
