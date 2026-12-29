import { useRef } from 'react'
import { experience, education } from '../data/portfolio'
import { useReveal } from './useReveal'

export default function Experience() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="section experience" id="experience" ref={ref} aria-label="Experience and education">
      <div className="wrap">
        <div className="experience-head">
          <div>
            <p className="section-label reveal">Chapter 3</p>
            <h2 className="section-heading reveal reveal-delay-1">
              Where I&apos;ve
              <br />
              <span className="accent">learned & contributed.</span>
            </h2>
          </div>
          <p className="section-intro reveal reveal-delay-2">
            From the manufacturing floor to software development — each step shaped how I think and build.
          </p>
        </div>

        <div className="experience-grid">
          <div className="experience-col">
            <p className="experience-col-label reveal">Work</p>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item reveal" key={item.id}>
                  <div className="timeline-card">
                    <div className="timeline-top">
                      <span className="timeline-type">{item.type}</span>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <h3 className="timeline-title">{item.title}</h3>
                    <p className="timeline-company">
                      {item.company}
                      {item.location ? <span className="timeline-location"> · {item.location}</span> : null}
                    </p>
                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="experience-col">
            <p className="experience-col-label reveal">Education</p>
            <div className="timeline">
              {education.map((item) => (
                <article className="timeline-item reveal" key={item.id}>
                  <div className="timeline-card">
                    <div className="timeline-top">
                      <span className="timeline-type">Education</span>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <h3 className="timeline-title">{item.degree}</h3>
                    <p className="timeline-company">
                      {item.school}
                      {item.location ? <span className="timeline-location"> · {item.location}</span> : null}
                    </p>
                    {item.note && <p className="timeline-note">{item.note}</p>}
                  </div>
                </article>
              ))}
            </div>

            <div className="experience-aside reveal">
              <p className="experience-aside-quote">
                &ldquo;Engineering gave me the discipline to build.
                <span className="accent"> Software gave me the canvas.</span>&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



