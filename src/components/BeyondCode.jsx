import { useRef, useState } from 'react'
import { beyondCode } from '../data/portfolio'
import { useReveal } from './useReveal'

const COLOR_STORY = [
  { name: 'Coral Pop', note: 'Warmth', bg: '#FF8F7A', ink: '#3b120b' },
  { name: 'Mint Studio', note: 'Freshness', bg: '#A8D8B9', ink: '#0b2d1b' },
  { name: 'Cyan Tide', note: 'Calm', bg: '#7BE3EE', ink: '#052f38' },
  { name: 'Lavender Ink', note: 'Play', bg: '#C7A6E8', ink: '#241036' },
]

export default function BeyondCode() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  useReveal(ref)

  const current = COLOR_STORY[active]

  return (
    <section className="section beyond" id="beyond" ref={ref} aria-label="Art meets engineering">
      <div className="beyond-glow" aria-hidden="true" />
      <div className="wrap beyond-grid">
        <div className="beyond-visual reveal">
          <div className="beyond-frame">
            <div
              className="beyond-frame-inner tints-studio"
              style={{ '--tint': current.bg, '--tint-ink': current.ink }}
            >
              <div className="tints-board">
                <article className="tints-pin tints-pin-cover">
                  <span className="pin-tack" aria-hidden="true" />
                  <div className="tints-pin-art">
                    <span className="tints-paint tints-paint-one" aria-hidden="true" />
                    <span className="tints-paint tints-paint-two" aria-hidden="true" />
                    <p className="beyond-showcase-kicker">Artistic Tints · Art Studio</p>
                    <h3 className="beyond-showcase-title">
                      Color, <span className="tints-highlight">craft</span>
                      <br />&amp; patience.
                    </h3>
                    <svg className="tints-brush" viewBox="0 0 260 22" fill="none" aria-hidden="true">
                      <path
                        d="M5 15C48 5 98 20 150 10C188 3 224 12 255 6"
                        stroke="var(--tint)"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <p className="beyond-showcase-text">
                    A little paint, a little patience, and a lot of heart — that&apos;s where my
                    creative side lives.
                  </p>
                </article>

                <div
                  className="tints-pin-grid"
                  role="group"
                  aria-label="Signature color palette — select a tint to pin it to the board"
                >
                  {COLOR_STORY.map((c, i) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`tints-pin tints-pin-tint tints-tilt-${i} ${active === i ? 'is-active' : ''}`}
                      style={{ '--swatch': c.bg, '--swatch-ink': c.ink }}
                      aria-pressed={active === i}
                      onClick={() => setActive(i)}
                      title={`Pin ${c.name}`}
                    >
                      <span className="pin-tack pin-tack-small" aria-hidden="true" />
                      <span className="tints-swatch-dab" aria-hidden="true">
                        <span className="tints-swatch-drip" />
                      </span>
                      <span className="tints-swatch-meta">
                        <span className="tints-swatch-name">{c.name}</span>
                        <span className="tints-swatch-note">{c.note}</span>
                      </span>
                    </button>
                  ))}
                </div>

                <div className="tints-readout" aria-live="polite">
                  <span className="tints-readout-dot" style={{ background: current.bg }} aria-hidden="true" />
                  <span className="tints-readout-text">
                    <strong>{current.name}</strong> · {current.note}
                  </span>
                </div>

                <article className="tints-pin tints-pin-note">
                  <span className="washi-tape" aria-hidden="true" />
                  <p className="tints-note-quote">Handmade. Personal. Made with patience.</p>
                  <div className="beyond-swatches" aria-hidden="true">
                    {COLOR_STORY.map((c) => (
                      <span className="swatch" key={c.name} style={{ background: c.bg }} />
                    ))}
                    <span className="swatch" style={{ background: '#F2C57C' }} />
                  </div>
                </article>
              </div>
            </div>
            <div className="beyond-frame-caption">
              <span className="beyond-frame-line" aria-hidden="true" />
              <span>art meets engineering</span>
            </div>
          </div>
        </div>

        <div className="beyond-copy">
          <p className="section-label reveal">Chapter 4</p>
          <h2 className="section-heading reveal reveal-delay-1">
            The maker
            <br />
            <span className="accent">behind the maker.</span>
          </h2>
          <p className="beyond-lead reveal reveal-delay-2">{beyondCode.lead}</p>
          {beyondCode.body.map((p, i) => (
            <p className="beyond-text reveal" key={i}>
              {p}
            </p>
          ))}

          <div className="beyond-highlights reveal">
            {beyondCode.highlights.map((h) => (
              <div className="beyond-highlight" key={h.label}>
                <p className="beyond-highlight-label">{h.label}</p>
                <p className="beyond-highlight-value">{h.value}</p>
              </div>
            ))}
          </div>

          <div className="beyond-cta reveal">
            <a className="btn btn-primary" href={beyondCode.instagram} target="_blank" rel="noreferrer">
              <span>Visit Artistic Tints</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
            <p className="beyond-handle">
              <span className="beyond-handle-label">Instagram</span>
              <a href={beyondCode.instagram} target="_blank" rel="noreferrer" className="beyond-handle-link">
                {beyondCode.instagramHandle}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
