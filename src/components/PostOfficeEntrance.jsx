import PostOfficeScene from './entrance/PostOfficeScene.jsx'
import { Postmark, Stamp, WaxSeal } from './Decor.jsx'

export default function PostOfficeEntrance({ onBegin, savedCount }) {
  return (
    <main className="entrance screen">
      <PostOfficeScene>
        <article className="notice-sheet">
          <span className="notice-tape tape-a" aria-hidden="true" />
          <span className="notice-tape tape-b" aria-hidden="true" />

          <p className="overline notice-overline">
            <span className="overline-rule" aria-hidden="true" />
            Est. somewhere between awake and asleep
          </p>

          <h1 className="display notice-display">
            Some letters find their way to you{' '}
            <span className="display-accent">
              at just the right time.
              <svg className="display-underline" viewBox="0 0 320 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8c58-4 118-5 176-2 46 2 92 3 140-2" fill="none" stroke="#C98F91" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="lede notice-lede">
            A little post office for the things you might need to hear. Take a slip from the desk,
            and we will look through the drawers for a letter with your name on it.
          </p>

          <div className="entrance-actions">
            <button type="button" className="cta-paper scene-cta" onClick={onBegin}>
              <span className="cta-top">See if there’s something for you</span>
              <span className="cta-bottom">
                <span>First class</span>
                <span className="cta-dots" aria-hidden="true" />
                <span>No. 001</span>
              </span>
              <WaxSeal className="cta-seal" size={40} initial="D" />
            </button>

            {savedCount > 0 && (
              <p className="hand entrance-kept">
                {savedCount === 1 ? 'one letter waits in your mailbox' : `${savedCount} letters wait in your mailbox`}
              </p>
            )}
          </div>

          <p className="hand entrance-note">
            <svg viewBox="0 0 26 26" width="24" height="24" fill="none" stroke="#645064" strokeWidth="1" aria-hidden="true">
              <path d="M13 2c3.4 6.2 5.8 8.6 12 10-6.2 1.4-8.6 3.8-10 10-1.4-6.2-3.8-8.6-10-10 6.2-1.4 8.6-3.8 10-10Z" />
            </svg>
            Leave your worries at the door. We’ll keep an eye on them.
          </p>

          <div className="notice-marks" aria-hidden="true">
            <Postmark className="notice-postmark" text="BETWEEN / 4 & 5" size={92} />
            <Stamp className="notice-stamp" variant="swallow" size={54} label="BY HAND" />
          </div>
        </article>
      </PostOfficeScene>

      <footer className="entrance-foot">
        <span className="foot-item">
          <span className="foot-label">Letters sent from here</span>
          <span className="foot-value">12,480</span>
        </span>
        <span className="foot-rule" aria-hidden="true" />
        <span className="foot-item">
          <span className="foot-label">Return address</span>
          <span className="foot-value hand">somewhere kind</span>
        </span>
        <span className="foot-rule" aria-hidden="true" />
        <span className="foot-item foot-item-last">
          <span className="foot-label">Open</span>
          <span className="foot-value">all night, if you need it</span>
        </span>
      </footer>
    </main>
  )
}
