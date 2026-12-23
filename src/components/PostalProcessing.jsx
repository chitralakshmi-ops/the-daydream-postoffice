import { useEffect, useState } from 'react'
import { Motif, Stamp } from './Decor.jsx'

const STATUS = [
  'Warming the paper.',
  'Checking the drawers at the back.',
  'Applying the stamp, a little crookedly.',
  'One little letter, coming right up…',
]

export default function PostalProcessing({ letter, intention, onDone }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const tick = window.setInterval(() => setStep((s) => Math.min(s + 1, STATUS.length - 1)), 680)
    const finish = window.setTimeout(onDone, 2800)
    return () => {
      window.clearInterval(tick)
      window.clearTimeout(finish)
    }
  }, [onDone])

  return (
    <main className="processing screen" aria-live="polite">
      <div className="processing-inner">
        <p className="overline">
          <span className="overline-rule" aria-hidden="true" />
          Sorting room · please wait
        </p>

        <div className="processing-tray">
          <div className="tray-letter">
            <span className="tray-greeting hand">{letter.greeting}</span>
            <span className="tray-line" />
            <span className="tray-line tray-line-short" />
            <span className="tray-line" />
            <div className="tray-stamp">
              <Stamp variant={letter.stamp} size={64} label="FIRST CLASS" />
              <span className="tray-stamp-hit" aria-hidden="true" />
            </div>
            <span className="tray-motif" aria-hidden="true">
              <Motif name={intention?.motif || 'peony'} size={40} />
            </span>
          </div>
          <div className="tray-front" aria-hidden="true">
            <span className="tray-slot" />
          </div>
        </div>

        <p className="processing-status hand">{STATUS[step]}</p>
        <div className="processing-dots" aria-hidden="true">
          {STATUS.map((_, index) => (
            <span key={index} className={index <= step ? 'is-on' : ''} />
          ))}
        </div>
        <p className="processing-fine">Nothing is saved or sent from this room.</p>
      </div>
    </main>
  )
}
