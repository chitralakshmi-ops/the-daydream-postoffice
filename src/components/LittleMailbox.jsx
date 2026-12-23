import { useEffect, useRef, useState } from 'react'
import { INTENTIONS } from '../content/letters.js'
import { Motif, WaxSeal } from './Decor.jsx'

const intentionLabel = (id) => INTENTIONS.find((item) => item.id === id)?.label || 'A letter'

export default function LittleMailbox({ open, letters, onClose, onOpenLetter, onLetGo, onVisitDesk }) {
  const panelRef = useRef(null)
  const [leaving, setLeaving] = useState(null)

  useEffect(() => {
    if (!open) {
      setLeaving(null)
      return
    }
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => panelRef.current?.focus(), 60)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
      window.clearTimeout(focusTimer)
    }
  }, [open, onClose])

  return (
    <div className={`mailbox-layer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <button type="button" className="mailbox-backdrop" onClick={onClose} tabIndex={-1} aria-label="Close mailbox" />
      <aside
        className="mailbox-panel"
        role="dialog"
        aria-modal="true"
        aria-label="My little mailbox"
        tabIndex={-1}
        ref={panelRef}
      >
        <header className="mailbox-head">
          <div>
            <p className="overline">
              <span className="overline-rule" aria-hidden="true" />
              Drawer 12 · your name on it
            </p>
            <h2 className="mailbox-title hand">My little mailbox</h2>
            <p className="mailbox-sub">
              {letters.length === 0
                ? 'Nothing kept yet. That is alright.'
                : `${letters.length} ${letters.length === 1 ? 'letter' : 'letters'} kept. They do not expire.`}
            </p>
          </div>
          <button type="button" className="mailbox-close" onClick={onClose} aria-label="Close my little mailbox">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M4 4 16 16M16 4 4 16" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="mailbox-list">
          {letters.length === 0 && (
            <div className="mailbox-empty">
              <Motif name="paperBoat" size={64} />
              <p className="mailbox-empty-line">Letters you keep will wait here, folded and quiet.</p>
              <button type="button" className="cta-paper cta-small" onClick={onVisitDesk}>
                <span className="cta-top">Go to the letter desk</span>
                <span className="cta-bottom">
                  <span>find one</span>
                  <span className="cta-dots" aria-hidden="true" />
                  <span>first class</span>
                </span>
              </button>
            </div>
          )}

          {letters.map((letter) => {
            const when = new Date(letter.savedAt || letter.date || Date.now()).toLocaleDateString(undefined, {
              day: 'numeric',
              month: 'short',
            })
            return (
              <div key={letter.id} className={`mailbox-item ${leaving === letter.id ? 'is-leaving' : ''}`}>
                <button type="button" className="mailbox-letter" onClick={() => onOpenLetter(letter)}>
                  <span className="mailbox-stamp" aria-hidden="true">
                    <WaxSeal size={34} initial={letter.name ? letter.name[0].toUpperCase() : 'D'} />
                  </span>
                  <span className="mailbox-letter-body">
                    <span className="mailbox-letter-top">
                      <span className="mailbox-letter-name">{letter.greeting}</span>
                      <span className="mailbox-letter-date">{when}</span>
                    </span>
                    <span className="mailbox-letter-snippet">{letter.paragraphs[0].slice(0, 92)}…</span>
                    <span className="mailbox-letter-tag">{intentionLabel(letter.intentionId)}</span>
                  </span>
                </button>
                <button
                  type="button"
                  className="mailbox-letgo"
                  onClick={() => {
                    setLeaving(letter.id)
                    window.setTimeout(() => onLetGo(letter.id), 260)
                  }}
                  aria-label={`Let go of the letter from ${when}`}
                >
                  let go
                </button>
              </div>
            )
          })}
        </div>

        <footer className="mailbox-foot">
          <p className="hand">kept on this device only. no accounts, no posting, no peeking.</p>
        </footer>
      </aside>
    </div>
  )
}
