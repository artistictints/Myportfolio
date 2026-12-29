import { useRef, useState } from 'react'
import { skillGroups } from '../data/portfolio'
import { useReveal } from './useReveal'

export default function Skills() {
  const ref = useRef(null)
  useReveal(ref)
  const [active, setActive] = useState(skillGroups[0].id)

  const activeGroup = skillGroups.find((g) => g.id === active) || skillGroups[0]

  return (
    <section className="section skills" id="skills" ref={ref} aria-label="Skills">
      <div className="wrap">
        <div className="skills-head">
          <div>
            <p className="section-label reveal">Chapter 1</p>
            <h2 className="section-heading reveal reveal-delay-1">
              The tools behind
              <br />
              <span className="accent">my work.</span>
            </h2>
          </div>
          <p className="section-intro reveal reveal-delay-2">
            Software, AI, and engineering — the tools I use to build.
          </p>
        </div>

        <div className="skills-layout">
          <div className="skills-tabs reveal reveal-delay-2" role="tablist" aria-label="Skill categories">
            {skillGroups.map((group, index) => (
              <button
                key={group.id}
                role="tab"
                aria-selected={active === group.id}
                aria-controls={`skill-panel-${group.id}`}
                id={`skill-tab-${group.id}`}
                className={`skill-tab ${active === group.id ? 'is-active' : ''}`}
                onClick={() => setActive(group.id)}
              >
                <span className="skill-tab-index">0{index + 1}</span>
                <span className="skill-tab-title">{group.title}</span>
                <span className="skill-tab-count">{group.items.length}</span>
              </button>
            ))}
          </div>

          <div
            className="skill-panel reveal reveal-delay-3"
            role="tabpanel"
            id={`skill-panel-${activeGroup.id}`}
            aria-labelledby={`skill-tab-${activeGroup.id}`}
            key={activeGroup.id}
          >
            <p className="skill-panel-kicker">Category</p>
            <h3 className="skill-panel-title">{activeGroup.title}</h3>
            <p className="skill-panel-desc">{activeGroup.description}</p>
            <div className="skill-tags">
              {activeGroup.items.map((item) => (
                <span className="skill-tag" key={item}>
                  <span className="skill-tag-dot" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
