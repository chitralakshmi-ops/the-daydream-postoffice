import { INTENTIONS } from '../content/letters.js'
import { Dots, Motif } from './Decor.jsx'

export default function LetterDesk({ selected, onSelect, onContinue, onHome }) {
  const chosen = INTENTIONS.find((item) => item.id === selected)

  return (
    <main className="desk screen">
      <div className="desk-heading">
        <p className="overline">
          <span className="overline-rule" aria-hidden="true" />
          The letter desk · second drawer
        </p>
        <h1 className="display display-small">
          Before we find your letter,
          <br /> tell us a little about today.
        </h1>
        <p className="lede desk-lede">
          Six kinds of letters are kept behind the counter. Choose whichever sounds
          closest. There is no wrong drawer.
        </p>
        <p className="hand desk-note">
          <svg viewBox="0 0 40 18" width="40" height="18" fill="none" stroke="#645064" strokeWidth="1" aria-hidden="true">
            <path d="M3 12c8-7 18-9 34-8M28 2l10 2-4 8" strokeLinecap="round" />
          </svg>
          pick one — or let us pick for you
        </p>
      </div>

      <div className="slip-grid" role="radiogroup" aria-label="Choose a kind of letter">
        {INTENTIONS.map((item, index) => {
          const isChosen = item.id === selected
          return (
            <button
              type="button"
              key={item.id}
              className={`slip ${isChosen ? 'is-chosen' : ''}`}
              role="radio"
              aria-checked={isChosen}
              onClick={() => onSelect(item.id)}
              style={{ '--rot': `${[-1.4, 0.9, -0.6, 1.3, -1.1, 0.7][index]}deg`, '--delay': `${index * 60}ms` }}
            >
              <span className="slip-top">
                <span className="slip-no">{item.twine}</span>
                <Motif name={item.motif} size={44} />
              </span>
              <span className="slip-label">{item.label}</span>
              <span className="slip-note hand">{item.note}</span>
              <span className="slip-rule" aria-hidden="true" />
              <span className="slip-foot">
                <span className="slip-stamp">{isChosen ? 'chosen, with care' : 'stamp here'}</span>
                <span className={`slip-tick ${isChosen ? 'is-on' : ''}`} aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.3">
                    <path d="M3 11c2 1.5 3 2.6 4 4 2.6-4.6 6-8 10-11" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="desk-foot">
        <div className="desk-foot-left">
          <Dots />
          <button type="button" className="text-link" onClick={onHome}>
            ← back to the door
          </button>
        </div>

        <div className={`desk-continue ${chosen ? 'is-live' : ''}`}>
          <span className="hand desk-chosen-note">
            {chosen ? `“${chosen.label}” — a good choice.` : 'choose a slip to continue'}
          </span>
          <button
            type="button"
            className="cta-paper cta-small"
            onClick={onContinue}
            disabled={!chosen}
            aria-disabled={!chosen}
          >
            <span className="cta-top">Take a seat at the desk</span>
            <span className="cta-bottom">
              <span>next</span>
              <span className="cta-dots" aria-hidden="true" />
              <span>the slip</span>
            </span>
          </button>
        </div>
      </div>
    </main>
  )
}
