import { useEffect, useRef, useState } from 'react'
import {
  BellArt,
  CatArt,
  ClockArt,
  CornerShelf,
  DeskThings,
  LampArt,
  MailboxArt,
  ParcelStack,
  PegLine,
  PlantArt,
  ShelfWall,
  WallPlaque,
  WindowWall,
} from './SceneArt.jsx'

const WONDERS_KEY = 'ddpo.wonders.v1'
const TOTAL_WONDERS = 9

const DRAWER_FINDS = [
  'In the drawer: a brass key with no door, and a label that says “for later”.',
  'In the drawer: a pressed violet, still faintly blue. Someone kept it on purpose.',
  'In the drawer: three stamps, one upside down. The upside-down one is for good luck.',
  'In the drawer: a shopping list that reads “milk, stamps, be kinder to myself”.',
  'In the drawer: a spare button, a very good pen, and half a cinema ticket.',
  'In the drawer: a small note that says “do not throw this away”. Nothing else. Just that.',
]

function readFound() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(WONDERS_KEY) || '[]')
    return Array.isArray(raw) ? raw.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

function timeAngles() {
  const now = new Date()
  return {
    hour: now.getHours() * 30 + now.getMinutes() * 0.5,
    minute: now.getMinutes() * 6,
  }
}

export default function PostOfficeScene({ children }) {
  const sceneRef = useRef(null)
  const hideTimer = useRef(null)
  const [angles] = useState(timeAngles)
  const [clockSpin, setClockSpin] = useState(0)
  const [dim, setDim] = useState(false)
  const [curtainsOpen, setCurtainsOpen] = useState(true)
  const [flagUp, setFlagUp] = useState(false)
  const [catAwake, setCatAwake] = useState(false)
  const [leaves, setLeaves] = useState(4)
  const [ringing, setRinging] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [whisper, setWhisper] = useState(null)
  const [found, setFound] = useState(readFound)

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  // Gentle depth: layers shift a few pixels with the pointer.
  useEffect(() => {
    const el = sceneRef.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    const onMove = (event) => {
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      el.style.setProperty('--mx', x.toFixed(3))
      el.style.setProperty('--my', y.toFixed(3))
    }
    const onLeave = () => {
      el.style.setProperty('--mx', '0')
      el.style.setProperty('--my', '0')
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const discover = (id, text) => {
    setWhisper({ id: Date.now(), text })
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setWhisper(null), 6800)
    setFound((current) => {
      if (current.includes(id)) return current
      const next = [...current, id]
      try {
        window.localStorage.setItem(WONDERS_KEY, JSON.stringify(next))
      } catch {
        /* a private window can refuse storage; the room still works */
      }
      return next
    })
  }

  const ring = () => {
    setRinging(false)
    window.requestAnimationFrame(() => setRinging(true))
    window.setTimeout(() => setRinging(false), 1200)
    discover('bell', 'You ring the bell. Somewhere upstairs, a chair scrapes back. Someone is coming down.')
  }

  const toggleLamp = () => {
    const next = !dim
    setDim(next)
    discover(
      'lamp',
      next
        ? 'You turn the lamp low. The room leans in a little closer. Nothing here needs to be bright.'
        : 'The lamp comes back up. The paper on the counter turns the colour of warm milk.',
    )
  }

  const toggleCurtains = () => {
    const next = !curtainsOpen
    setCurtainsOpen(next)
    discover(
      'window',
      next
        ? 'You pull the curtains back. A swallow is heading home over the rooftops, a little late.'
        : 'You close the curtains. Outside can wait. The street keeps its own company.',
    )
  }

  const toggleMailbox = () => {
    const next = !flagUp
    setFlagUp(next)
    discover(
      'mailbox',
      next
        ? 'You lift the little flag. Something settles inside: a letter addressed to you, from a day you have not had yet.'
        : 'You lower the flag. The letter stays where it is. It is not in a hurry.',
    )
  }

  const pokeCat = () => {
    const next = !catAwake
    setCatAwake(next)
    discover(
      'cat',
      next
        ? 'The shop cat opens one eye. It considers you, then decides you are allowed to stay.'
        : 'The cat closes its eye again and goes back to being a warm, opinionated cushion.',
    )
  }

  const waterPlant = () => {
    setLeaves((current) => (current >= 6 ? 3 : current + 1))
    discover('plant', 'You water the fern. It answers with a new leaf, out of equal parts spite and affection.')
  }

  const spinClock = () => {
    setClockSpin((current) => current + 360)
    discover('clock', 'The clock keeps its own time. Here it is always about a quarter to maybe.')
  }

  const openDrawer = () => {
    const next = !drawerOpen
    setDrawerOpen(next)
    if (!next) return
    const text = DRAWER_FINDS[Math.floor(Math.random() * DRAWER_FINDS.length)]
    discover('drawer', text)
  }

  const pullLetter = () => {
    discover(
      'shelf',
      'You reach into the pigeonholes. A letter with no address is waiting for the right person. It has been waiting patiently, and it does not mind.',
    )
  }

  const hint =
    found.length === 0
      ? 'nine small things here like being noticed'
      : found.length >= TOTAL_WONDERS
        ? 'all nine found. the room is fond of you'
        : 'a few things are still waiting for you'

  return (
    <div
      className={[
        'scene',
        dim ? 'is-dim' : '',
        curtainsOpen ? '' : 'curtains-closed',
        flagUp ? 'flag-up' : '',
        drawerOpen ? 'drawer-open' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      ref={sceneRef}
    >
      <div className="scene-wall" aria-hidden="true" />
      <div className="scene-rail" aria-hidden="true" />
      <div className="scene-dado" aria-hidden="true" />
      <div className="scene-glow" aria-hidden="true" />

      <div className="scene-pegline" aria-hidden="true">
        <PegLine />
      </div>
      <div className="scene-picture" aria-hidden="true">
        <WallPlaque />
      </div>
      <div className="scene-cornershelf" aria-hidden="true">
        <CornerShelf />
      </div>

      <div className="scene-motes" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className={`mote mote-${i + 1}`} />
        ))}
      </div>

      {/* ---------------------------------------------------------- window */}
      <div className="scene-window">
        <WindowWall />
        <button
          type="button"
          className="hotspot hotspot-window"
          onClick={toggleCurtains}
          aria-pressed={!curtainsOpen}
        >
          <span className="hotspot-name">the window</span>
        </button>
      </div>

      {/* ---------------------------------------------------------- notice */}
      <div className="scene-notice">{children}</div>

      {/* ---------------------------------------------------------- shelving */}
      <div className="scene-shelves">
        <ShelfWall />
        <button type="button" className="hotspot hotspot-shelf" onClick={pullLetter}>
          <span className="hotspot-name">the pigeonholes</span>
        </button>
        <button type="button" className="hotspot hotspot-clock" onClick={spinClock} aria-label="Look at the clock">
          <ClockArt hourAngle={angles.hour} minuteAngle={angles.minute} spin={clockSpin} />
          <span className="hotspot-name">the clock</span>
        </button>
      </div>

      {/* ---------------------------------------------------------- lamp */}
      <button
        type="button"
        className="scene-lamp"
        onClick={toggleLamp}
        aria-pressed={dim}
        aria-label="Turn the pendant lamp up or down"
      >
        <LampArt />
      </button>

      {/* ---------------------------------------------------------- counter */}
      <div className="scene-counter">
        <div className="counter-items">
          <div className="counter-thing thing-desk">
            <DeskThings />
          </div>

          <button type="button" className="counter-thing thing-bell" onClick={ring} aria-label="Ring the counter bell">
            <BellArt ringing={ringing} />
            <span className="hotspot-name">ring it</span>
          </button>

          <button type="button" className="counter-thing thing-cat" onClick={pokeCat} aria-label="Greet the shop cat">
            <CatArt awake={catAwake} />
            <span className="hotspot-name">the cat</span>
          </button>

          <button type="button" className="counter-thing thing-plant" onClick={waterPlant} aria-label="Water the fern">
            <PlantArt leaves={leaves} />
            <span className="hotspot-name">the fern</span>
          </button>

          <button type="button" className="counter-thing thing-mailbox" onClick={toggleMailbox} aria-pressed={flagUp} aria-label="Lift the mailbox flag">
            <MailboxArt up={flagUp} />
            <span className="hotspot-name">the mailbox</span>
          </button>

          <div className="counter-thing thing-parcels" aria-hidden="true">
            <ParcelStack />
          </div>
        </div>

        <div className="counter-slab" aria-hidden="true" />
        <div className="counter-front">
          <span className="counter-plate" aria-hidden="true">
            <span className="counter-plate-top">The Daydream Post Office</span>
            <span className="counter-plate-sub">sorting room · after hours</span>
          </span>

          <button
            type="button"
            className={`counter-drawer ${drawerOpen ? 'is-open' : ''}`}
            onClick={openDrawer}
            aria-expanded={drawerOpen}
            aria-label="Open the counter drawer"
          >
            <span className="drawer-guts" aria-hidden="true" />
            <span className="drawer-face">
              <span className="drawer-handle" />
              <span className="drawer-label">things found</span>
            </span>
          </button>

          <div className="counter-note">
            <span className="counter-note-label">Small wonders found</span>
            <span className="counter-note-count">
              {String(found.length).padStart(2, '0')}
              <span className="counter-note-total"> / {String(TOTAL_WONDERS).padStart(2, '0')}</span>
            </span>
            <p className="counter-note-hint hand" aria-live="polite">
              {hint}
            </p>
          </div>
        </div>
      </div>

      <div className="scene-shade" aria-hidden="true" />

      {whisper && (
        <div className="whisper" key={whisper.id} role="status" aria-live="polite">
          <span className="whisper-pin" aria-hidden="true" />
          <p>{whisper.text}</p>
          <button type="button" className="whisper-close" onClick={() => setWhisper(null)} aria-label="Close this note">
            <svg viewBox="0 0 14 14" width="12" height="12" aria-hidden="true">
              <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
