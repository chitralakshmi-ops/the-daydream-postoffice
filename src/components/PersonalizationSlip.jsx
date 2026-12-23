import { MOODS, REMINDERS } from '../content/letters.js'
import { Motif, Postmark, Sprig } from './Decor.jsx'

const MAX_DETAIL = 120

export default function PersonalizationSlip({ form, intention, onField, onSubmit, onBack }) {
  const toggle = (field, value) => onField(field, form[field] === value ? null : value)

  return (
    <main className="personalize screen">
      <aside className="personalize-margin" aria-hidden="true">
        <div className="margin-slip">
          <span className="margin-slip-top">CORRESPONDENCE SLIP</span>
          <span className="margin-slip-no">No. 104</span>
          <span className="margin-slip-rule" />
          <span className="margin-slip-note hand">for internal dream use only</span>
        </div>
        <Sprig size={104} accent="#C5B7D1" className="margin-sprig" />
        <p className="margin-line hand">no forms are stored.<br />nothing leaves this room.</p>
      </aside>

      <section className="slip-sheet">
        <header className="slip-sheet-head">
          <div>
            <p className="overline">
              <span className="overline-rule" aria-hidden="true" />
              {intention ? intention.twine.replace('No. ', 'Drawer ') : 'The letter desk'}
            </p>
            <h1 className="display display-small slip-title">
              A few small things,
              <br /> so the letter knows you.
            </h1>
          </div>
          <div className="slip-sheet-mark" aria-hidden="true">
            <Motif name={intention?.motif || 'peony'} size={54} />
            <Postmark text="RECEIVED / 04" size={86} />
          </div>
        </header>

        <p className="slip-lede">
          You can answer all of this, some of it, or none of it. The letter will still arrive.
        </p>

        <form
          className="correspondence-form"
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit()
          }}
        >
          <div className="form-row">
            <label className="form-label" htmlFor="name">
              <span className="form-no hand">01</span>
              What should we call you?
            </label>
            <input
              id="name"
              className="ink-input"
              type="text"
              value={form.name}
              maxLength={24}
              autoComplete="off"
              placeholder="a name, a nickname, or nothing at all"
              onChange={(event) => onField('name', event.target.value)}
            />
            <span className="form-hint hand">optional — we’ll say “you” if you’d rather</span>
          </div>

          <fieldset className="form-row">
            <legend className="form-label">
              <span className="form-no hand">02</span>
              What’s today been feeling like?
            </legend>
            <div className="chip-row">
              {MOODS.map((mood) => (
                <button
                  key={mood.id}
                  type="button"
                  className={`chip ${form.mood === mood.id ? 'is-on' : ''}`}
                  aria-pressed={form.mood === mood.id}
                  onClick={() => toggle('mood', mood.id)}
                >
                  {mood.label}
                </button>
              ))}
            </div>
            <span className="form-hint hand">tap a second time to unchoose</span>
          </fieldset>

          <fieldset className="form-row">
            <legend className="form-label">
              <span className="form-no hand">03</span>
              What would you like someone to remind you of?
            </legend>
            <div className="chip-row">
              {REMINDERS.map((reminder) => (
                <button
                  key={reminder.id}
                  type="button"
                  className={`chip ${form.reminder === reminder.id ? 'is-on' : ''}`}
                  aria-pressed={form.reminder === reminder.id}
                  onClick={() => toggle('reminder', reminder.id)}
                >
                  {reminder.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="form-row form-row-last">
            <label className="form-label" htmlFor="detail">
              <span className="form-no hand">04</span>
              Is there something small you’d like your letter to know?
            </label>
            <textarea
              id="detail"
              className="ink-input ink-textarea"
              rows={2}
              maxLength={MAX_DETAIL}
              value={form.detail}
              placeholder="Something about your day, a little worry, a tiny victory…"
              onChange={(event) => onField('detail', event.target.value.slice(0, MAX_DETAIL))}
            />
            <div className="form-hint-row">
              <span className="form-hint hand">kept only on this page. never sent anywhere.</span>
              <span className={`char-count ${form.detail.length > 100 ? 'is-near' : ''}`}>
                {form.detail.length} / {MAX_DETAIL}
              </span>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="text-link" onClick={onBack}>
              ← choose a different drawer
            </button>
            <div className="form-submit">
              <span className="hand submit-note">we’ll look in the back room</span>
              <button type="submit" className="cta-paper cta-small">
                <span className="cta-top">Find my letter</span>
                <span className="cta-bottom">
                  <span>sealed by hand</span>
                  <span className="cta-dots" aria-hidden="true" />
                  <span>1 of 1</span>
                </span>
              </button>
            </div>
          </div>
        </form>
      </section>
    </main>
  )
}
