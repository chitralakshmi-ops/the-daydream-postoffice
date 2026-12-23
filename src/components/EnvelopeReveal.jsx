import { useEffect, useRef, useState } from 'react'
import { Dots, Postmark, Stamp, WaxSeal } from './Decor.jsx'
import { STAMP_LABELS } from '../content/letters.js'

export default function EnvelopeReveal({ letter, onOpened }) {
  const [phase, setPhase] = useState('closed')
  const timers = useRef([])
  const openedRef = useRef(false)

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const open = () => {
    if (openedRef.current) return
    openedRef.current = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const flapTime = reduce ? 160 : 720
    const riseTime = reduce ? 380 : 1650

    setPhase('opening')
    timers.current.push(window.setTimeout(() => setPhase('rising'), flapTime))
    timers.current.push(
      window.setTimeout(() => {
        setPhase('opened')
        onOpened()
      }, riseTime + flapTime),
    )
  }

  const label = STAMP_LABELS[letter.stamp] || 'BY HAND'

  return (
    <main className={`envelope-scene screen phase-${phase}`}>
      <span className="envelope-dim" aria-hidden="true" />
      <p className="overline envelope-overline">
        <span className="overline-rule" aria-hidden="true" />
        Mail room · just arrived
      </p>

      <div className="envelope-stage">
        <div className="envelope-holder">
          <button
            type="button"
            className="envelope"
            onClick={open}
            aria-label={`Open the envelope addressed to ${letter.name || 'you'}`}
          >
            <span className="env-shadow" aria-hidden="true" />
            <span className="env-back" aria-hidden="true" />
            <span className="env-lining-area" aria-hidden="true">
              <span className="env-lining-pattern" />
            </span>

            <span className="env-sheet" aria-hidden="true">
              <span className="env-sheet-greeting hand">{letter.greeting}</span>
              <span className="env-sheet-rule" />
              <span className="env-sheet-line" />
              <span className="env-sheet-line" />
              <span className="env-sheet-line env-sheet-line-short" />
              <span className="env-sheet-sign hand">{letter.signoff}</span>
            </span>

            <span className="env-front" aria-hidden="true">
              <span className="env-address">
                <span className="env-to hand">
                  {letter.name ? `For ${letter.name}` : 'For you'}
                </span>
                <span className="env-street">
                  {letter.name ? 'somewhere you are tonight' : 'the person reading this'}
                </span>
                <span className="env-city">by hand · daydream p.o.</span>
              </span>
              <span className="env-front-fold env-front-fold-l" />
              <span className="env-front-fold env-front-fold-r" />
            </span>

            <span className="env-v" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 0 L50 45 L100 0" fill="none" stroke="rgba(81,66,60,.34)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>

            <span className="env-stamp-wrap" aria-hidden="true">
              <Stamp variant={letter.stamp} size={80} label={label} />
              <Postmark className="env-postmark" text={letter.postmark} size={116} />
            </span>

            <span className="env-flap" aria-hidden="true">
              <span className="env-flap-lining" />
            </span>

            <span className="env-seal-wrap" aria-hidden="true">
              <WaxSeal size={64} initial={letter.name ? letter.name[0].toUpperCase() : 'D'} />
            </span>
          </button>

          <p className="envelope-hint hand" aria-live="polite">
            {phase === 'closed' ? 'Tap the envelope to open your letter.' : 'Opening, gently…'}
          </p>
          <Dots className="envelope-dots" />
        </div>

        <aside className="envelope-meta">
          <p className="envelope-message">“This one found its way to you.”</p>
          <dl className="envelope-ledger">
            <div>
              <dt>Addressed to</dt>
              <dd>{letter.name || 'whoever is reading this'}</dd>
            </div>
            <div>
              <dt>Drawer</dt>
              <dd>{letter.intentionId}</dd>
            </div>
            <div>
              <dt>Postmark</dt>
              <dd>{letter.postmark.replace(' / ', ' · ')}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>light, but not empty</dd>
            </div>
          </dl>
          <p className="envelope-small hand">no need to sign for it</p>
        </aside>
      </div>
    </main>
  )
}
