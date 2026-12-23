import { useCallback, useEffect, useRef, useState } from 'react'
import { INTENTIONS, MOODS, REMINDERS, composeLetter } from './content/letters.js'
import { getUsedDrafts, markDraftUsed, useMailbox } from './hooks/useMailbox.js'
import PostOfficeEntrance from './components/PostOfficeEntrance.jsx'
import LetterDesk from './components/LetterDesk.jsx'
import PersonalizationSlip from './components/PersonalizationSlip.jsx'
import PostalProcessing from './components/PostalProcessing.jsx'
import EnvelopeReveal from './components/EnvelopeReveal.jsx'
import LetterView from './components/LetterView.jsx'
import LittleMailbox from './components/LittleMailbox.jsx'

const EMPTY_FORM = {
  intention: null,
  mood: null,
  reminder: null,
  detail: '',
  name: '',
}

export default function App() {
  const [stage, setStage] = useState('entrance')
  const [wiping, setWiping] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [letter, setLetter] = useState(null)
  const [mailboxOpen, setMailboxOpen] = useState(false)
  const [fromMailbox, setFromMailbox] = useState(false)
  const { letters, keep, letGo } = useMailbox()
  const swapTimer = useRef(null)

  useEffect(() => () => clearTimeout(swapTimer.current), [])

  const go = useCallback((next, { wipe = true } = {}) => {
    clearTimeout(swapTimer.current)
    if (!wipe) {
      setStage(next)
      window.scrollTo(0, 0)
      return
    }
    setWiping(true)
    swapTimer.current = setTimeout(() => {
      setStage(next)
      window.scrollTo(0, 0)
    }, 430)
  }, [])

  const setField = useCallback((field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }, [])

  const writeLetter = useCallback(
    (overrides = {}) => {
      const source = { ...form, ...overrides }
      const next = composeLetter({
        intentionId: source.intention,
        moodId: source.mood,
        reminderId: source.reminder,
        detail: source.detail,
        name: source.name,
        usedDraftIds: getUsedDrafts(),
        seed: Math.floor(Math.random() * 1_000_000_000),
      })
      markDraftUsed(next.draftId)
      setLetter(next)
      setFromMailbox(false)
      return next
    },
    [form],
  )

  const handleBegin = () => go('desk')
  const handleIntent = (id) => {
    setField('intention', id)
  }
  const handleDeskContinue = () => {
    if (!form.intention) return
    go('personalize')
  }
  const handleFindLetter = () => {
    writeLetter()
    go('processing')
  }
  const handleProcessingDone = () => go('envelope')
  const handleEnvelopeOpened = () => go('letter', { wipe: false })
  const handleAnother = () => {
    writeLetter()
    go('processing')
  }
  const handleReadAgain = () => go('envelope')
  const handleHome = () => {
    setLetter(null)
    setForm(EMPTY_FORM)
    setFromMailbox(false)
    go('entrance')
  }
  const handleOpenSaved = (saved) => {
    setLetter(saved)
    setFromMailbox(true)
    setMailboxOpen(false)
    go('letter', { wipe: false })
  }

  const intention = INTENTIONS.find((item) => item.id === form.intention) || null
  const mood = MOODS.find((item) => item.id === form.mood) || null
  const reminder = REMINDERS.find((item) => item.id === form.reminder) || null

  return (
    <div className="site" data-stage={stage}>
      <PostalHeader
        stage={stage}
        savedCount={letters.length}
        onHome={handleHome}
        onOpenMailbox={() => setMailboxOpen(true)}
      />

      <div className="stage-wrap">
        {stage === 'entrance' && (
          <PostOfficeEntrance onBegin={handleBegin} savedCount={letters.length} />
        )}

        {stage === 'desk' && (
          <LetterDesk
            selected={form.intention}
            onSelect={handleIntent}
            onContinue={handleDeskContinue}
            onHome={handleHome}
          />
        )}

        {stage === 'personalize' && (
          <PersonalizationSlip
            form={form}
            intention={intention}
            onField={setField}
            onSubmit={handleFindLetter}
            onBack={() => go('desk')}
          />
        )}

        {stage === 'processing' && letter && (
          <PostalProcessing letter={letter} intention={intention} onDone={handleProcessingDone} />
        )}

        {stage === 'envelope' && letter && (
          <EnvelopeReveal letter={letter} onOpened={handleEnvelopeOpened} />
        )}

        {stage === 'letter' && letter && (
          <LetterView
            letter={letter}
            intention={INTENTIONS.find((item) => item.id === letter.intentionId) || intention}
            mood={MOODS.find((item) => item.id === letter.moodId)}
            reminder={REMINDERS.find((item) => item.id === letter.reminderId)}
            kept={letters.some((item) => item.id === letter.id)}
            fromMailbox={fromMailbox}
            onKeep={keep}
            onAnother={handleAnother}
            onReadAgain={handleReadAgain}
            onOpenMailbox={() => setMailboxOpen(true)}
            onBackToMailbox={() => setMailboxOpen(true)}
            savedCount={letters.length}
          />
        )}
      </div>

      <LittleMailbox
        open={mailboxOpen}
        letters={letters}
        onClose={() => setMailboxOpen(false)}
        onOpenLetter={handleOpenSaved}
        onLetGo={letGo}
        onVisitDesk={() => {
          setMailboxOpen(false)
          go('desk')
        }}
      />

      {wiping && <div className="wipe" aria-hidden="true" onAnimationEnd={() => setWiping(false)}><span /></div>}
    </div>
  )
}

function PostalHeader({ stage, savedCount, onHome, onOpenMailbox }) {
  const onLetter = stage === 'letter' || stage === 'envelope'
  return (
    <header className={`masthead ${onLetter ? 'is-quiet' : ''}`}>
      <button type="button" className="wordmark" onClick={onHome} aria-label="The Daydream Post Office — back to the entrance">
        <span className="wordmark-mark" aria-hidden="true">
          <svg viewBox="0 0 22 22" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M2 6.5h18v11H2z" />
            <path d="M2 6.5 11 13l9-6.5" />
            <circle cx="16.6" cy="10" r="2.2" stroke="#C98F91" />
          </svg>
        </span>
        <span className="wordmark-text">
          The Daydream <em>Post Office</em>
        </span>
      </button>
      <div className="masthead-right">
        <span className="masthead-meta hand">letters answered by hand, mostly</span>
        <button type="button" className="mailbox-link" onClick={onOpenMailbox}>
          My little mailbox
          <span className="mailbox-count">{String(savedCount).padStart(2, '0')}</span>
        </button>
      </div>
    </header>
  )
}
