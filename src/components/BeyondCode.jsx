import { useEffect, useRef, useState } from 'react'
import { beyondCode } from '../data/portfolio'
import { useReveal } from './useReveal'

const COLOR_STORY = [
  { name: 'Coral Pop', hex: '#FF8F7A', note: 'Warmth', bg: '#FF8F7A', ink: '#3b120b' },
  { name: 'Mint Studio', hex: '#A8D8B9', note: 'Freshness', bg: '#A8D8B9', ink: '#0b2d1b' },
  { name: 'Cyan Tide', hex: '#7BE3EE', note: 'Calm', bg: '#7BE3EE', ink: '#052f38' },
  { name: 'Lavender Ink', hex: '#C7A6E8', note: 'Play', bg: '#C7A6E8', ink: '#241036' },
]

export default function BeyondCode() {
  const ref = useRef(null)
  const timer = useRef(null)
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  useReveal(ref)

  useEffect(() => () => clearTimeout(timer.current), [])

  const pickTint = async (index) => {
    setActive(index)
    try {
      const hex = COLOR_STORY[index].hex
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex)
      } else {
        const ta = document.createElement('textarea')
        ta.value = hex
        ta.style.cssText = 'position:fixed;left:-9999px;opacity:0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        ta.remove()
      }
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      // Preview still works even if clipboard access is blocked.
    }
  }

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
              <div className="tints-canvas">
                <span className="tints-paint tints-paint-one" aria-hidden="true" />
                <span className="tints-paint tints-paint-two" aria-hidden="true" />
                <span className="tints-paint tints-paint-three" aria-hidden="true" />
                <span className="tints-canvas-grid" aria-hidden="true" />

                <div className="tints-canvas-top">
                  <p className="beyond-showcase-kicker">Artistic Tints · Art Studio</p>
                  <span className="tints-hint" aria-hidden="true">
                    <span className="tints-hint-dot" />
                    tap a tint
                  </span>
                </div>

                <div className="tints-canvas-center">
                  <h3 className="beyond-showcase-title">
                    Color, <span className="tints-highlight">craft</span>
                    <br />&amp; patience.
                  </h3>
                  <p className="beyond-showcase-text">
                    A little paint, a little patience, and a lot of heart — that&apos;s where my
                    creative side lives.
                  </p>
                  <svg className="tints-brush" viewBox="0 0 260 22" fill="none" aria-hidden="true">
                    <path
                      d="M5 15C48 5 98 20 150 10C188 3 224 12 255 6"
                      stroke="var(--tint)"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <span className="tints-seal" aria-hidden="true">
                  made by
                  <br />
                  <strong>hand</strong>
                </span>
              </div>

              <div
                className="tints-swatches"
                role="group"
                aria-label="Signature color palette — select a tint to preview and copy its hex code"
              >
                {COLOR_STORY.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`tints-swatch ${active === i ? 'is-active' : ''}`}
                    style={{ '--swatch': c.bg, '--swatch-ink': c.ink }}
                    aria-pressed={active === i}
                    onClick={() => pickTint(i)}
                    title={`Preview and copy ${c.hex}`}
                  >
                    <span className="tints-swatch-dab" aria-hidden="true">
                      <span className="tints-swatch-drip" />
                    </span>
                    <span className="tints-swatch-meta">
                      <span className="tints-swatch-name">{c.name}</span>
                      <span className="tints-swatch-hex">{c.hex}</span>
                    </span>
                    <span className="tints-swatch-note">{c.note}</span>
                  </button>
                ))}
              </div>

              <div className="tints-readout" aria-live="polite">
                <span className="tints-readout-dot" style={{ background: current.bg }} aria-hidden="true" />
                <span className="tints-readout-text">
                  <strong>{current.name}</strong> · {current.hex} · {current.note}
                </span>
                <span className={`tints-readout-status ${copied ? 'is-copied' : ''}`}>
                  {copied ? 'Copied hex!' : 'Tap to copy hex'}
                </span>
              </div>

              <div className="beyond-art-details">
                <div className="beyond-palette">
                  <div className="beyond-swatches" aria-hidden="true">
                    {COLOR_STORY.map((c) => (
                      <span className="swatch" key={c.name} style={{ background: c.bg }} />
                    ))}
                    <span className="swatch" style={{ background: '#F2C57C' }} />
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
