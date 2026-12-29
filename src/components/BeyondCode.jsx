import { useRef } from 'react'
import { beyondCode } from '../data/portfolio'
import { useReveal } from './useReveal'

const COLOR_STORY = [
  { name: 'Coral Pop', hex: '#FF8F7A', note: 'Warmth', bg: '#FF8F7A' },
  { name: 'Mint Studio', hex: '#A8D8B9', note: 'Freshness', bg: '#A8D8B9' },
  { name: 'Cyan Tide', hex: '#7BE3EE', note: 'Calm', bg: '#7BE3EE' },
  { name: 'Lavender Ink', hex: '#C7A6E8', note: 'Play', bg: '#C7A6E8' },
]

export default function BeyondCode() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section className="section beyond" id="beyond" ref={ref} aria-label="Art meets engineering">
      <div className="beyond-glow" aria-hidden="true" />
      <div className="wrap beyond-grid">
        <div className="beyond-visual reveal">
          <div className="beyond-frame">
            <div className="beyond-frame-inner beyond-art-stage">
              <div className="beyond-art-intro">
                <p className="beyond-showcase-kicker">Artistic Tints · Art Studio</p>
                <h3 className="beyond-showcase-title">Color, craft<br />&amp; patience.</h3>
                <p className="beyond-showcase-text">
                  A little paint, a little patience, and a lot of heart — that&apos;s where my
                  creative side lives.
                </p>
              </div>

              <div className="beyond-color-board" aria-label="Signature color palette">
                {COLOR_STORY.map((c) => (
                  <div className="beyond-color-tile" key={c.name}>
                    <span className="beyond-color-chip" style={{ background: c.bg }} aria-hidden="true" />
                    <div className="beyond-color-meta">
                      <span className="beyond-color-name">{c.name}</span>
                      <span className="beyond-color-hex">{c.hex}</span>
                    </div>
                    <span className="beyond-color-note">{c.note}</span>
                  </div>
                ))}
              </div>

              <div className="beyond-art-details">
                <div className="beyond-palette">
                  <div className="beyond-swatches" aria-hidden="true">
                    <span className="swatch" style={{ background: '#FF8F7A' }} />
                    <span className="swatch" style={{ background: '#F2C57C' }} />
                    <span className="swatch" style={{ background: '#7BE3EE' }} />
                    <span className="swatch" style={{ background: '#A8D8B9' }} />
                    <span className="swatch" style={{ background: '#C7A6E8' }} />
                  </div>
                  <p className="beyond-palette-note">Handmade. Personal. Made with patience.</p>
                </div>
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
