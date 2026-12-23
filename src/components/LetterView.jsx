import { useEffect, useMemo, useRef, useState } from 'react'
import { letterToText, STAMP_LABELS } from '../content/letters.js'
import { Motif, Postmark, Stamp, WaxSeal } from './Decor.jsx'

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text)
  }
  return new Promise((resolve, reject) => {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    try {
      document.execCommand('copy') ? resolve() : reject(new Error('copy failed'))
    } catch (error) {
      reject(error)
    } finally {
      document.body.removeChild(area)
    }
  })
}

export default function LetterView({
  letter,
  intention,
  mood,
  reminder,
  kept,
  fromMailbox,
  onKeep,
  onAnother,
  onReadAgain,
  onOpenMailbox,
  savedCount,
}) {
  const [shareNote, setShareNote] = useState('')
  const [justKept, setJustKept] = useState(false)
  const noteTimer = useRef(null)

  const flatText = useMemo(() => letterToText(letter), [letter])

  useEffect(() => {
    setShareNote('')
    setJustKept(false)
    return () => window.clearTimeout(noteTimer.current)
  }, [letter.id])

  const handleShare = async () => {
    const payload = {
      title: 'A letter from The Daydream Post Office',
      text: flatText,
    }
    try {
      if (navigator.share) {
        await navigator.share(payload)
        setShareNote('Shared. May it reach someone gently.')
      } else {
        await copyText(flatText)
        setShareNote('Letter copied. Paste it wherever kindness is needed.')
      }
    } catch (error) {
      if (error?.name === 'AbortError') return
      try {
        await copyText(flatText)
        setShareNote('Sharing is blocked here, so the letter was copied instead.')
      } catch {
        setShareNote('This browser will not copy automatically. Please select the text and copy it.')
      }
    }
    window.clearTimeout(noteTimer.current)
    noteTimer.current = window.setTimeout(() => setShareNote(''), 6000)
  }

  const handleKeep = () => {
    if (kept) {
      onOpenMailbox()
      return
    }
    onKeep(letter)
    setJustKept(true)
    window.clearTimeout(noteTimer.current)
    noteTimer.current = window.setTimeout(() => setJustKept(false), 4000)
  }

  const dateLabel = new Date(letter.savedAt || letter.date || Date.now()).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <main className="letter-scene screen">
      <article className="letter-sheet" aria-label="Your letter">
        <div className="letter-sheet-head">
          <div className="letter-head-left">
            <span className="letter-office">The Daydream Post Office</span>
            <span className="letter-head-rule" aria-hidden="true" />
            <span className="letter-meta">
              delivered {dateLabel} · {intention?.twine || 'No. 01'} · by hand
            </span>
          </div>
          <div className="letter-head-right" aria-hidden="true">
            <Stamp variant={letter.stamp} size={64} label={STAMP_LABELS[letter.stamp] || 'BY HAND'} />
            <Postmark className="letter-postmark" text={letter.postmark} size={104} />
          </div>
        </div>

        <div className="letter-body">
          <p className="letter-greeting hand">{letter.greeting}</p>

          {letter.paragraphs.map((paragraph, index) => (
            <p
              key={`${letter.id}-${index}`}
              className="letter-paragraph"
              style={{ '--i': index }}
            >
              {paragraph}
            </p>
          ))}

          <div className="letter-divider" aria-hidden="true">
            <span />
            <Motif name="star" size={26} />
            <span />
          </div>

          <p className="letter-signoff hand">{letter.signoff}</p>
          <p className="letter-signature">{letter.signature}</p>
          {letter.postscript && <p className="letter-ps hand">{letter.postscript}</p>}
        </div>

        <div className="letter-sheet-foot" aria-hidden="true">
          <span className="letter-wax">
            <WaxSeal size={46} initial={letter.name ? letter.name[0].toUpperCase() : 'D'} />
          </span>
          <span className="letter-foot-note">
            {mood ? `today felt ${mood.label.toLowerCase()}` : 'a letter for an ordinary, particular day'}
            {reminder ? ` · ${reminder.label.toLowerCase()}` : ''}
          </span>
        </div>
      </article>

      <section className="letter-actions" aria-label="Letter actions">
        <div className="actions-row">
          <button type="button" className={`paper-btn ${kept ? 'is-kept' : ''}`} onClick={handleKeep}>
            <span className="paper-btn-title">{kept ? 'Kept in your mailbox' : 'Keep this letter'}</span>
            <span className="paper-btn-sub">{kept ? 'read it again any time' : 'save it to my little mailbox'}</span>
          </button>

          <button type="button" className="paper-btn" onClick={handleShare}>
            <span className="paper-btn-title">Send a little kindness</span>
            <span className="paper-btn-sub">share or copy the letter</span>
          </button>

          <button type="button" className="paper-btn" onClick={onAnother}>
            <span className="paper-btn-title">Write me another</span>
            <span className="paper-btn-sub">a different letter, same care</span>
          </button>
        </div>

        <div className="actions-links">
          <button type="button" className="text-link" onClick={fromMailbox ? onOpenMailbox : onReadAgain}>
            {fromMailbox ? '← back to my little mailbox' : 'Read it again'}
          </button>
          <span className="actions-dot" aria-hidden="true" />
          <button type="button" className="text-link" onClick={onOpenMailbox}>
            My little mailbox{savedCount ? ` (${savedCount})` : ''}
          </button>
          <span className="actions-dot" aria-hidden="true" />
          <span className="actions-fine">letters are written in advance and chosen for you. no one is watching you read.</span>
        </div>

        <p className="actions-status" role="status" aria-live="polite">
          {justKept && !shareNote ? 'Tucked into your mailbox. It will wait there.' : shareNote}
        </p>
      </section>
    </main>
  )
}
