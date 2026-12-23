import { useId } from 'react'

/*
  Hand-drawn pieces for the entrance room.
  Everything is flat ink + wash, sized to its own viewBox, so the same
  drawing works in the desktop room and in the tall mobile stack.
*/

const INK = '#51423C'
const WOOD = '#9C7049'
const WOOD_DEEP = '#75503A'
const WOOD_LIGHT = '#BB8B60'
const NIGHT = '#453849'
const NIGHT_DEEP = '#372C3C'
const CREAM = '#F5EFE5'

/* ------------------------------------------------------------- window */

const STARS = [
  [150, 132, 1.7],
  [205, 178, 1.1],
  [246, 120, 1.4],
  [320, 150, 1.2],
  [448, 210, 1.5],
  [472, 140, 1],
  [128, 232, 1.2],
  [392, 128, 1.1],
  [230, 248, 1.3],
]

export function WindowWall() {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      className="art-window"
      viewBox="0 0 560 600"
      role="img"
      aria-label="A tall arched window at night. Hills, rooftops and a street lamp are outside. Curtains hang at the sides."
    >
      <defs>
        <clipPath id={`sky-${uid}`}>
          <path d="M96 566V266a184 184 0 0 1 368 0v300Z" />
        </clipPath>
      </defs>

      {/* window frame */}
      <path d="M70 570V262a210 210 0 0 1 420 0v308Z" fill={WOOD} />
      <path d="M70 570V262a210 210 0 0 1 420 0v308Z" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M86 570V264a194 194 0 0 1 388 0v306" fill="none" stroke={INK} strokeOpacity=".32" strokeWidth="1.1" />

      <g clipPath={`url(#sky-${uid})`}>
        <rect x="60" y="40" width="440" height="540" fill={NIGHT} />

        {STARS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={CREAM} opacity={i % 3 ? 0.4 : 0.65} />
        ))}
        <path d="M438 176c.7 4.6 1.9 5.8 6.5 6.5-4.6.7-5.8 1.9-6.5 6.5-.7-4.6-1.9-5.8-6.5-6.5 4.6-.7 5.8-1.9 6.5-6.5Z" fill={CREAM} opacity=".55" />

        {/* moon */}
        <circle cx="384" cy="168" r="33" fill={CREAM} opacity=".92" />
        <circle cx="399" cy="155" r="29" fill={NIGHT} />
        <circle cx="374" cy="182" r="3.2" fill={NIGHT} opacity=".22" />
        <circle cx="381" cy="196" r="2.1" fill={NIGHT} opacity=".18" />

        {/* far hills */}
        <path d="M60 452c46-34 88-30 132-6 44 24 78 18 118-8 40-26 84-22 130 6 30 18 48 22 80 12v120H60Z" fill={NIGHT_DEEP} />
        {/* near rooftops */}
        <path d="M60 486c36-10 54-2 74-16l16 16h30l14-12 20 12h40l14-20 18 20h34l18-14 22 14h50l20-8v96H60Z" fill="#2B2131" />
        <g fill="#2B2131">
          <rect x="118" y="470" width="26" height="34" />
          <path d="M112 470 131 454l19 16Z" />
          <rect x="252" y="460" width="30" height="44" />
          <path d="M246 460 267 442l21 18Z" />
          <rect x="392" y="466" width="24" height="38" />
          <path d="M386 466 404 450l18 16Z" />
        </g>
        {/* lit windows in town */}
        <g fill="#E7C489">
          <rect x="126" y="480" width="6" height="7" opacity=".85" />
          <rect x="260" y="472" width="6" height="7" opacity=".7" />
          <rect x="398" y="478" width="6" height="7" opacity=".8" />
          <rect x="410" y="492" width="5" height="6" opacity=".5" />
        </g>

        {/* street lamp */}
        <g stroke="#251C29" strokeWidth="2.2" fill="none">
          <path d="M186 522V392" />
          <path d="M186 402c0-14 10-22 24-22" />
        </g>
        <path d="M206 372l14 6-4 14h-14l-4-14Z" fill="#251C29" />
        <circle cx="210" cy="384" r="5.4" fill="#F2CE8C" />
        <circle cx="210" cy="384" r="15" fill="#F2CE8C" opacity=".15" />

        {/* glass glints */}
        <path d="M140 300 300 96l26 30L170 330Z" fill={CREAM} opacity=".045" />
        <path d="M330 300 420 140l18 22-70 150Z" fill={CREAM} opacity=".035" />

        {/* two birds going home */}
        <g className="bird bird-a" fill="#251C29">
          <path d="M0 5c3.4-5.4 7.6-5.6 10.4-1.2C13 0 17.2.4 20.6 5.4c-4-.8-6.6.6-10.2 2.6C6.8 6 4.2 4.4 0 5Z" />
        </g>
        <g className="bird bird-b" fill="#251C29" opacity=".8">
          <path d="M0 4c2.6-4.2 5.8-4.4 8-1 1.9-3.3 5.1-3 7.8.6-3.1-.6-5.1.5-7.8 2-2.8-1.5-5-2.6-8-1.6Z" />
        </g>
      </g>

      {/* mullions */}
      <rect x="276" y="82" width="8" height="488" fill={WOOD_DEEP} />
      <rect x="276" y="82" width="2.4" height="488" fill={WOOD_LIGHT} opacity=".55" />
      <rect x="96" y="312" width="368" height="7" fill={WOOD_DEEP} />
      <rect x="96" y="444" width="368" height="7" fill={WOOD_DEEP} />
      <circle cx="280" cy="352" r="4.4" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1" />

      {/* sill */}
      <rect x="56" y="556" width="448" height="18" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1.6" />
      <rect x="64" y="574" width="432" height="9" fill={WOOD_DEEP} stroke={INK} strokeWidth="1.2" />

      {/* letter left on the sill */}
      <g transform="translate(330 512) rotate(-7)">
        <rect width="86" height="54" fill="#EFE3D1" stroke={INK} strokeWidth="1.2" />
        <path d="M0 0l43 32L86 0" fill="none" stroke={INK} strokeWidth="1.1" opacity=".55" />
        <path d="M14 42h40" stroke={INK} strokeWidth=".9" opacity=".3" />
      </g>

      {/* curtain rod */}
      <path d="M42 62h476" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="42" cy="62" r="7" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1.4" />
      <circle cx="518" cy="62" r="7" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1.4" />
      <path d="M78 62v14M482 62v14" stroke={INK} strokeWidth="2" />

      {/* curtains */}
      <g className="curtain curtain-l">
        <path
          d="M42 66c-6 74 2 148-4 220-2 30 2 44-4 58-10 44 2 128-4 216h124c-8-84 4-166-6-210-6-26 0-38-4-64-6-72 4-146-2-220Z"
          fill="#C79797"
          stroke={INK}
          strokeWidth=".7"
          strokeOpacity=".35"
        />
        <path d="M42 66c-6 74 2 148-4 220-2 30 2 44-4 58-10 44 2 128-4 216" fill="none" stroke="#A97170" strokeWidth="1.4" opacity=".5" />
        <path d="M84 70c-2 76 2 146-4 216-2 32 2 44-2 60-4 24 0 74-2 116" fill="none" stroke="#A97170" strokeWidth="1.2" opacity=".4" />
        <path d="M118 68c-2 76 0 146-4 218-2 32 2 44-2 60-2 24 0 74-2 116" fill="none" stroke="#A97170" strokeWidth="1" opacity=".3" />
        <path d="M142 70c-2 76 4 146-2 214" fill="none" stroke="#A97170" strokeWidth="1" opacity=".22" />
        <rect x="26" y="330" width="112" height="12" rx="4" fill="#A97170" stroke={INK} strokeWidth=".8" opacity=".9" transform="rotate(-1.5 26 336)" />
        <circle cx="138" cy="337" r="6" fill="#A97170" stroke={INK} strokeWidth=".8" />
        <path d="M140 342c8 6 10 14 6 20M140 342c-6 8-14 10-20 8" fill="none" stroke="#A97170" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="curtain curtain-r">
        <path
          d="M518 66c6 74-2 148 4 220 2 30-2 44 4 58 10 44-2 128 4 216H406c8-84-4-166 6-210 6-26 0-38 4-64 6-72-4-146 2-220Z"
          fill="#C79797"
          stroke={INK}
          strokeWidth=".7"
          strokeOpacity=".35"
        />
        <path d="M518 66c6 74-2 148 4 220 2 30-2 44 4 58 10 44-2 128 4 216" fill="none" stroke="#A97170" strokeWidth="1.4" opacity=".5" />
        <path d="M476 70c2 76-2 146 4 216 2 32-2 44 2 60 4 24 0 74 2 116" fill="none" stroke="#A97170" strokeWidth="1.2" opacity=".4" />
        <path d="M442 68c2 76 0 146 4 218 2 32-2 44 2 60 2 24 0 74 2 116" fill="none" stroke="#A97170" strokeWidth="1" opacity=".3" />
        <path d="M418 70c2 76-4 146 2 214" fill="none" stroke="#A97170" strokeWidth="1" opacity=".22" />
        <rect x="422" y="330" width="112" height="12" rx="4" fill="#A97170" stroke={INK} strokeWidth=".8" opacity=".9" transform="rotate(1.5 534 336)" />
        <circle cx="422" cy="337" r="6" fill="#A97170" stroke={INK} strokeWidth=".8" />
        <path d="M420 342c-8 6-10 14-6 20M420 342c6 8 14 10 20 8" fill="none" stroke="#A97170" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------- shelves */

const CUBBIES = [
  'letters', 'letters', 'parcel', 'letters',
  'jar', 'letters', 'letters', 'letters',
  'letters', 'parcel', 'letters', 'jar',
  'letters', 'letters', 'letters', 'letters',
]

function CubbyContents({ kind, index }) {
  const tilt = index % 3 === 0 ? -5 : index % 3 === 1 ? 3 : -2
  if (kind === 'parcel') {
    return (
      <g>
        <rect x="22" y="52" width="76" height="50" fill="#B08460" stroke={INK} strokeWidth="1.3" />
        <path d="M60 52v50M22 76h76" stroke="#7E5B40" strokeWidth="4" />
        <path d="M60 76l-8-8 8-8 8 8Z" fill="#E9DDCC" stroke={INK} strokeWidth=".8" />
        <rect x="34" y="58" width="20" height="13" fill="#EFE3D1" stroke={INK} strokeWidth=".7" />
      </g>
    )
  }
  if (kind === 'jar') {
    return (
      <g>
        <rect x="38" y="40" width="44" height="62" rx="6" fill="#DCE0D5" fillOpacity=".7" stroke={INK} strokeWidth="1.2" />
        <rect x="42" y="34" width="36" height="9" rx="3" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1.1" />
        <rect x="46" y="62" width="26" height="32" fill="#EFE3D1" stroke={INK} strokeWidth=".8" transform="rotate(-3 59 78)" />
        <path d="M50 74h18M50 81h14" stroke={INK} strokeWidth=".8" opacity=".45" />
      </g>
    )
  }
  return (
    <g transform={`translate(0 ${index % 2 ? 3 : 0})`}>
      <g transform={`rotate(${tilt} 60 78)`}>
        <rect x="20" y="60" width="62" height="40" fill="#F1E7D6" stroke={INK} strokeWidth="1.1" />
        <path d="M20 60l31 22 31-22" fill="none" stroke={INK} strokeWidth="1" opacity=".5" />
        <path d="M27 55c8-3 15-3 23 0" fill="none" stroke="#C98F91" strokeWidth="1.4" opacity=".9" />
      </g>
      {index % 2 === 0 && (
        <g transform="rotate(4 92 70)">
          <rect x="76" y="50" width="48" height="32" fill="#EFE3D1" stroke={INK} strokeWidth="1" />
          <path d="M76 50l24 17 24-17" fill="none" stroke={INK} strokeWidth=".9" opacity=".45" />
        </g>
      )}
      {index === 6 && <path d="M100 44l10 0" stroke="#C98F91" strokeWidth="2" />}
    </g>
  )
}

export function ShelfWall() {
  const cells = CUBBIES.map((kind, index) => {
    const col = index % 4
    const row = Math.floor(index / 4)
    return {
      kind,
      index,
      x: 32 + col * 126,
      y: 96 + row * 112,
    }
  })

  return (
    <svg
      className="art-shelves"
      viewBox="0 0 560 560"
      role="img"
      aria-label="A wooden cabinet of pigeonholes filled with letters, small parcels and a jar of stamps."
    >
      {/* top shelf */}
      <path d="M28 84h504" stroke={WOOD_LIGHT} strokeWidth="12" strokeLinecap="round" />
      <path d="M28 84h504" stroke={INK} strokeWidth="1.4" opacity=".55" />
      <g transform="translate(44 38)">
        <path d="M14 38h28l-4 20H18Z" fill="#C98F91" stroke={INK} strokeWidth="1.2" />
        <path d="M26 38c-6 0-9-4-7-9m12 9c6 0 9-4 7-9" fill="none" stroke="#7F8E76" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g transform="translate(96 36)">
        <rect x="0" y="6" width="78" height="46" fill="#EFE3D1" stroke={INK} strokeWidth="1.2" />
        <path d="M0 6l39 27L78 6" fill="none" stroke={INK} strokeWidth="1" opacity=".5" />
        <path d="M32 0h20" stroke="#C98F91" strokeWidth="2" />
      </g>
      <g transform="translate(430 34)">
        <rect x="0" y="6" width="34" height="48" fill="#DCE0D5" stroke={INK} strokeWidth="1.2" />
        <rect x="6" y="2" width="22" height="7" rx="2" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1" />
        <path d="M8 24h18M8 32h12" stroke={INK} strokeWidth="1" opacity=".4" />
      </g>

      {/* cabinet */}
      <rect x="16" y="86" width="528" height="466" rx="4" fill={WOOD} stroke={INK} strokeWidth="2" />
      <rect x="22" y="92" width="516" height="454" fill={WOOD_DEEP} opacity=".5" />
      <rect x="30" y="94" width="500" height="470" fill="#E4D4BD" stroke={INK} strokeWidth="1" strokeOpacity=".4" />

      {cells.map(({ kind, index, x, y }) => (
        <g key={index} className={`cubby cubby-${index}`} transform={`translate(${x} ${y})`}>
          <rect width="118" height="104" fill="#DCCAB0" opacity=".55" />
          <rect width="118" height="104" fill="none" stroke={INK} strokeWidth=".9" strokeOpacity=".28" />
          <path d="M0 104h118" stroke={INK} strokeWidth=".7" opacity=".16" />
          <g className={index === 2 || index === 9 ? 'sliding-letter' : undefined} style={{ animationDelay: `${(index % 5) * 2.4}s` }}>
            <CubbyContents kind={kind} index={index} />
          </g>
        </g>
      ))}

      {/* dividers */}
      {[0, 1, 2].map((i) => (
        <rect key={`v${i}`} x={146 + i * 126} y="96" width="7" height="466" fill={WOOD_DEEP} />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={`h${i}`} x="30" y={202 + i * 112} width="500" height="7" fill={WOOD_DEEP} />
      ))}
      <rect x="30" y="94" width="8" height="470" fill={WOOD_LIGHT} opacity=".5" />

      {/* brass label */}
      <g transform="translate(206 520)">
        <rect width="148" height="26" rx="3" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1.2" />
        <text x="74" y="17" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="8" letterSpacing="2.4" fill={INK} opacity=".8">
          SORTING ROOM
        </text>
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------- clock */

export function ClockArt({ hourAngle, minuteAngle, spin }) {
  return (
    <svg
      className="art-clock"
      viewBox="0 0 150 220"
      role="img"
      aria-label="A wooden wall clock."
    >
      {/* hanger */}
      <path d="M75 4v14" stroke={INK} strokeWidth="2" />
      <circle cx="75" cy="6" r="4" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1.2" />

      {/* case */}
      <path d="M24 40h102a10 10 0 0 1 10 10v122a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10V50a10 10 0 0 1 10-10Z" fill={WOOD} stroke={INK} strokeWidth="2" />
      <path d="M32 48h86a8 8 0 0 1 8 8v106a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V56a8 8 0 0 1 8-8Z" fill={WOOD_LIGHT} opacity=".55" />
      <path d="M20 30h110l-8 14H28Z" fill={WOOD_DEEP} stroke={INK} strokeWidth="1.4" />
      <path d="M24 186h102l6 12H18Z" fill={WOOD_DEEP} stroke={INK} strokeWidth="1.4" />

      {/* face */}
      <circle cx="75" cy="104" r="44" fill="#F3E9D7" stroke={INK} strokeWidth="1.8" />
      <circle cx="75" cy="104" r="38" fill="none" stroke={INK} strokeWidth=".7" opacity=".3" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180
        const x1 = 75 + Math.sin(a) * 33
        const y1 = 104 - Math.cos(a) * 33
        const x2 = 75 + Math.sin(a) * 37
        const y2 = 104 - Math.cos(a) * 37
        return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={INK} strokeWidth={i % 3 === 0 ? 1.8 : 1} opacity=".6" />
      })}
      <text x="75" y="82" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="9" fontStyle="italic" fill={INK} opacity=".5">
        Daydream
      </text>

      {/* hands */}
      <g style={{ transform: `rotate(${hourAngle + spin}deg)`, transformOrigin: '75px 104px', transition: 'transform 1.1s cubic-bezier(.2,.8,.2,1)' }}>
        <path d="M75 104V80" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      </g>
      <g style={{ transform: `rotate(${minuteAngle + spin}deg)`, transformOrigin: '75px 104px', transition: 'transform 1.1s cubic-bezier(.2,.8,.2,1)' }}>
        <path d="M75 104V68" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g className="clock-second" style={{ transformOrigin: '75px 104px' }}>
        <path d="M75 112V64" stroke="#C98F91" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="75" cy="112" r="3" fill="#C98F91" />
      </g>
      <circle cx="75" cy="104" r="3.4" fill={INK} />

      {/* pendulum window */}
      <rect x="58" y="154" width="34" height="34" rx="5" fill="#E9DDCC" stroke={INK} strokeWidth="1.2" />
      <g className="clock-pendulum" style={{ transformOrigin: '75px 156px' }}>
        <path d="M75 156v22" stroke={INK} strokeWidth="1.4" />
        <circle cx="75" cy="180" r="6.4" fill="#C98F91" stroke={INK} strokeWidth="1.1" />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------- counter objects */

export function CatArt({ awake }) {
  return (
    <svg className={`art-cat ${awake ? 'is-awake' : ''}`} viewBox="0 0 200 120" role="img" aria-label="A shop cat curled on the counter.">
      <ellipse cx="104" cy="110" rx="78" ry="7" fill={INK} opacity=".14" />
      <path className="cat-tail" d="M150 100c26 2 36-16 26-30-7-10-22-6-20 6 1 7 9 8 13 3" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <path className="cat-tail" d="M150 100c26 2 36-16 26-30-7-10-22-6-20 6 1 7 9 8 13 3" fill="none" stroke="#D9B98C" strokeWidth="8" strokeLinecap="round" />

      <path d="M44 102c0-24 18-42 54-42 40 0 62 18 62 42Z" fill="#D9B98C" stroke={INK} strokeWidth="1.8" />
      <path d="M96 60c2 12 0 28-4 42M120 60c1 12 0 28-2 42M78 64c1 10 0 24-2 38" fill="none" stroke={INK} strokeWidth="1.1" opacity=".18" />
      <path d="M108 66c14-6 30-4 40 8 4 5 6 12 6 20" fill="none" stroke="#C79077" strokeWidth="7" opacity=".35" strokeLinecap="round" />
      <path d="M78 92c10-6 32-6 44 0 8 3 12 7 12 10H74c-2-4 0-7 4-10Z" fill="#E9DDCC" opacity=".6" />

      <g className="cat-head">
        <path d="M36 54 28 20l30 16Z" fill="#D9B98C" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M76 48 92 22l10 26Z" fill="#D9B98C" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M38 48 33 27l18 10Z" fill="#C98F91" opacity=".6" />
        <path d="M79 45l9-15 6 16Z" fill="#C98F91" opacity=".6" />
        <path d="M30 58c0-18 14-30 32-30s32 12 32 30-14 30-32 30-32-12-32-30Z" fill="#D9B98C" stroke={INK} strokeWidth="1.8" />
        <path d="M43 52c4 4 9 4 13 0M68 52c4 4 9 4 13 0" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" className="cat-eye cat-eye-sleep" />
        <g className="cat-eye cat-eye-open">
          <ellipse cx="49" cy="52" rx="4" ry="4.6" fill={INK} />
          <ellipse cx="75" cy="52" rx="4" ry="4.6" fill={INK} />
        </g>
        <path d="M59 62v2m0 0c-2.4 2.4-5 2.6-6 1m6-1c2.4 2.4 5 2.6 6 1" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M62 66l2 1-2 1" fill="none" stroke="#B5796F" strokeWidth="1.4" />
        <path d="M30 60 12 57M30 66l-16 4M94 60l18-3M94 66l16 4" stroke={INK} strokeWidth=".9" opacity=".4" strokeLinecap="round" />
        <path d="M42 78c8 3 22 3 30-1" fill="none" stroke="#B5796F" strokeWidth="1.2" opacity=".35" />
      </g>
    </svg>
  )
}

export function PlantArt({ leaves }) {
  const fronds = [
    { d: 'M60 96C56 74 46 58 30 44', leaf: 'M30 44c-8-2-13-8-14-16 9 1 15 7 14 16Z', delay: 0 },
    { d: 'M60 96C64 72 76 56 94 44', leaf: 'M94 44c8-2 13-8 14-16-9 1-15 7-14 16Z', delay: 0.3 },
    { d: 'M60 96C58 68 54 44 50 22', leaf: 'M50 22c-6-3-9-9-9-16 8 2 12 8 9 16Z', delay: 0.6 },
    { d: 'M60 96C66 70 72 50 82 32', leaf: 'M82 32c7-2 11-7 12-14-8 1-13 6-12 14Z', delay: 0.9 },
    { d: 'M60 96C50 76 38 66 24 62', leaf: 'M24 62c-7 0-13-4-16-10 8-1 14 2 16 10Z', delay: 1.2 },
    { d: 'M60 96C70 78 84 68 100 64', leaf: 'M100 64c7 0 13-4 16-10-8-1-14 2-16 10Z', delay: 1.5 },
  ]
  return (
    <svg className="art-plant" viewBox="0 0 120 160" role="img" aria-label="A small fern in a clay pot.">
      {fronds.slice(0, leaves).map((f, i) => (
        <g key={i} className="plant-frond" style={{ animationDelay: `${f.delay}s` }}>
          <path d={f.d} fill="none" stroke="#6E7D66" strokeWidth="2" strokeLinecap="round" />
          <path d={f.leaf} fill="#A9B7A0" stroke="#6E7D66" strokeWidth="1" />
        </g>
      ))}
      <path d="M36 118h48l-6 34H42Z" fill="#C98F91" stroke={INK} strokeWidth="1.5" />
      <path d="M32 114h56v9H32Z" fill="#B97F80" stroke={INK} strokeWidth="1.4" />
      <path d="M32 114h56v9H32Z" fill="none" stroke={INK} strokeWidth="1.4" />
      <path d="M50 134h20" stroke={INK} strokeWidth="1" opacity=".3" />
      <path d="M60 118v-4" stroke={INK} strokeWidth="1" opacity=".25" />
    </svg>
  )
}

export function MailboxArt({ up }) {
  return (
    <svg className="art-mailbox" viewBox="0 0 190 150" role="img" aria-label="A small plum mailbox with a rose flag.">
      <ellipse cx="92" cy="144" rx="76" ry="6" fill={INK} opacity=".16" />
      <path d="M28 140V112h112v28" fill="#9C7049" stroke={INK} strokeWidth="1.8" />
      <path d="M28 112h112" stroke={INK} strokeWidth="2.4" />
      <path d="M46 112V80a46 46 0 0 1 46-46h12a46 46 0 0 1 46 46v32Z" fill="#7E5F73" stroke={INK} strokeWidth="2" />
      <path d="M56 108V80a36 36 0 0 1 36-36h10a36 36 0 0 1 36 36v28Z" fill="#957387" opacity=".55" />
      <path d="M66 108V80a26 26 0 0 1 26-26h8a26 26 0 0 1 26 26v28Z" fill="none" stroke={INK} strokeWidth="1" opacity=".28" />
      <path d="M66 66h54" stroke={INK} strokeWidth=".9" opacity=".3" />
      <rect x="70" y="72" width="46" height="6" rx="3" fill={INK} opacity=".5" />
      <path d="M88 96h10" stroke={INK} strokeWidth="1.2" opacity=".4" />
      <path d="M42 52c10-6 22-9 34-9" fill="none" stroke="#C4A7B5" strokeWidth="2.4" opacity=".6" strokeLinecap="round" />

      {/* the letter in the slot */}
      <g className="mailbox-letter">
        <rect x="76" y="34" width="34" height="24" fill="#EFE3D1" stroke={INK} strokeWidth="1.1" />
        <path d="M76 34l17 12 17-12" fill="none" stroke={INK} strokeWidth=".9" opacity=".5" />
        <path d="M84 51h18" stroke={INK} strokeWidth=".8" opacity=".35" />
      </g>

      {/* flag */}
      <g className="mailbox-flag">
        <path d="M160 118V52" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M160 54h-24v20h24Z" fill="#C98F91" stroke={INK} strokeWidth="1.5" />
        <path d="M160 58h-20" stroke={INK} strokeWidth=".8" opacity=".3" />
      </g>
      <circle cx="160" cy="118" r="4" fill={INK} />
    </svg>
  )
}

/* ------------------------------------------------------------- dressing */

export function PegLine() {
  const letters = [
    { x: 78, y: 34, r: -5 },
    { x: 250, y: 52, r: 3 },
    { x: 430, y: 40, r: -3 },
    { x: 700, y: 46, r: 4 },
    { x: 1010, y: 34, r: -4 },
    { x: 1218, y: 40, r: 5 },
  ]
  return (
    <svg className="art-pegline" viewBox="0 0 1320 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-20 26C210 60 420 68 660 42 880 18 1080 20 1340 44" fill="none" stroke="#3A2B36" strokeOpacity=".5" strokeWidth="3" />
      <path d="M-20 26C210 60 420 68 660 42 880 18 1080 20 1340 44" fill="none" stroke="#E9DDCC" strokeOpacity=".55" strokeWidth="1.4" strokeDasharray="3 4" />
      {letters.map((l, i) => (
        <g key={i} className="peg-letter" style={{ animationDelay: `${i * 0.9}s` }} transform={`translate(${l.x} ${l.y}) rotate(${l.r})`}>
          <rect x="14" y="4" width="4" height="13" rx="1" fill="#D9C7A8" stroke={INK} strokeWidth=".8" />
          <rect x="0" y="14" width="36" height="26" fill="#EFE3D1" stroke={INK} strokeWidth=".9" />
          <path d="M0 14l18 12 18-12" fill="none" stroke={INK} strokeWidth=".8" opacity=".45" />
          <rect x="0" y="14" width="36" height="26" fill="none" stroke="#C98F91" strokeWidth="1.4" strokeOpacity=".55" />
        </g>
      ))}
    </svg>
  )
}

export function ParcelStack() {
  return (
    <svg className="art-parcels" viewBox="0 0 170 120" role="img" aria-label="Two brown parcels tied with string.">
      <ellipse cx="86" cy="116" rx="76" ry="5" fill={INK} opacity=".16" />
      <g transform="translate(4 54) rotate(-2)">
        <rect width="104" height="62" fill="#A97C58" stroke={INK} strokeWidth="1.6" />
        <path d="M52 0v62M0 31h104" stroke="#7E5B40" strokeWidth="4" />
        <path d="M52 31l-7-7 7-7 7 7Z" fill="#E9DDCC" stroke={INK} strokeWidth=".8" />
        <rect x="12" y="40" width="26" height="14" fill="#EFE3D1" stroke={INK} strokeWidth=".8" />
      </g>
      <g transform="translate(56 12) rotate(3)">
        <rect width="76" height="46" fill="#BB8B60" stroke={INK} strokeWidth="1.5" />
        <path d="M38 0v46M0 23h76" stroke="#8B6446" strokeWidth="3.4" />
        <rect x="8" y="6" width="20" height="10" fill="#C98F91" opacity=".75" />
        <path d="M8 12h20" stroke={INK} strokeWidth=".7" opacity=".4" />
      </g>
      <g transform="translate(128 40) rotate(-6)">
        <path d="M0 40h34l-4-32H4Z" fill="#E9DDCC" stroke={INK} strokeWidth="1.3" />
        <path d="M6 20h22M8 27h18" stroke={INK} strokeWidth=".9" opacity=".35" />
      </g>
    </svg>
  )
}

export function CornerShelf() {
  return (
    <svg className="art-cornershelf" viewBox="0 0 260 150" role="img" aria-label="A wall shelf with jars, letters and a small plant.">
      <path d="M14 112h232v10H14Z" fill="#8B6446" stroke={INK} strokeWidth="1.5" />
      <path d="M40 122v18l-12 10M220 122v18l12 10" fill="none" stroke="#6E4E36" strokeWidth="4" />
      <path d="M14 112h232" stroke="#C7A077" strokeWidth="2" opacity=".7" />

      <g transform="translate(28 26)">
        <path d="M0 74V34c0-6 5-10 11-10h6c6 0 11 4 11 10v40Z" fill="#DCE0D5" fillOpacity=".7" stroke={INK} strokeWidth="1.3" />
        <rect x="3" y="18" width="22" height="8" rx="3" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1.1" />
        <path d="M6 48h18M6 58h12" stroke={INK} strokeWidth=".9" opacity=".35" />
      </g>
      <g transform="translate(82 40)">
        <path d="M0 60V28c0-5 4-8 9-8h3c5 0 9 3 9 8v32Z" fill="#C98F91" fillOpacity=".55" stroke={INK} strokeWidth="1.3" />
        <rect x="2" y="16" width="17" height="7" rx="3" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1" />
        <path d="M5 44h12" stroke={INK} strokeWidth=".9" opacity=".35" />
      </g>
      <g transform="translate(124 40)">
        <rect x="0" y="10" width="44" height="48" fill="#EFE3D1" stroke={INK} strokeWidth="1.2" />
        <path d="M0 10l22 16 22-16" fill="none" stroke={INK} strokeWidth="1" opacity=".45" />
        <path d="M31 10v48" stroke="#C98F91" strokeWidth="2" opacity=".8" />
      </g>
      <g transform="translate(182 22)">
        <path d="M13 58h28l-4 28H17Z" fill="#C98F91" stroke={INK} strokeWidth="1.3" />
        <path d="M10 54h34v7H10Z" fill="#B97F80" stroke={INK} strokeWidth="1.2" />
        <path d="M27 54c-8 0-12-6-9-12m9 12c8 0 12-6 9-12" fill="none" stroke="#7F8E76" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 36c-4-4-4-9 0-12 3 3 3 8 0 12Z" fill="#A9B7A0" stroke="#6E7D66" strokeWidth=".8" />
      </g>
      <g transform="translate(36 8)">
        <path d="M0 8h32v10H0Z" fill="#E9DDCC" stroke={INK} strokeWidth="1" />
        <path d="M4 4h24v5H4Z" fill="#D9C7A8" stroke={INK} strokeWidth=".9" />
      </g>
    </svg>
  )
}

export function WallPlaque() {
  return (
    <svg className="art-plaque" viewBox="0 0 150 96" role="img" aria-label="A small framed print of a postage stamp.">
      <path d="M4 4h142v88H4Z" fill="#8B6446" stroke={INK} strokeWidth="1.6" />
      <path d="M9 9h132v78H9Z" fill="#E9DDCC" stroke={INK} strokeWidth="1" />
      <path d="M28 22h94v52H28Z" fill="#F1E7D6" stroke={INK} strokeWidth="1" />
      <circle cx="75" cy="46" r="16" fill="none" stroke={INK} strokeWidth="1" opacity=".55" />
      <path d="M75 34c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" fill="#C98F91" fillOpacity=".55" stroke={INK} strokeWidth=".8" />
      <path d="M34 64h82" stroke={INK} strokeWidth=".7" opacity=".3" />
      <path d="M64 8v4M86 8v4" stroke={INK} strokeWidth="1.4" />
    </svg>
  )
}

export function BellArt({ ringing }) {
  return (
    <svg className={`art-bell ${ringing ? 'is-ringing' : ''}`} viewBox="0 0 90 84" role="img" aria-label="A small brass counter bell.">
      <ellipse cx="45" cy="74" rx="32" ry="6" fill={INK} opacity=".16" />
      <path d="M14 72V64h62v8a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8Z" fill="#8A6A3F" stroke={INK} strokeWidth="1.5" />
      <path d="M22 64c0-18 10-30 23-30s23 12 23 30Z" fill="#C9A466" stroke={INK} strokeWidth="1.6" />
      <path d="M34 46c2-7 6-11 11-11 4 0 7 2 9 5" fill="none" stroke="#EFD9A8" strokeWidth="2.4" strokeLinecap="round" opacity=".8" />
      <path d="M38 64h14" stroke={INK} strokeWidth="1" opacity=".25" />
      <path d="M45 34V24" stroke={INK} strokeWidth="2" />
      <circle cx="45" cy="21" r="4" fill="#C9A466" stroke={INK} strokeWidth="1.4" />
    </svg>
  )
}

export function DeskThings() {
  return (
    <svg className="art-desk" viewBox="0 0 190 96" role="img" aria-label="A stack of letters, a pen and ink, and three rubber stamps.">
      <g transform="translate(6 40) rotate(-3)">
        <rect width="96" height="52" fill="#E4D4BD" stroke={INK} strokeWidth="1.2" />
        <rect x="2" y="-5" width="96" height="52" fill="#EFE3D1" stroke={INK} strokeWidth="1.2" />
        <path d="M2 47l48-30 48 30" fill="none" stroke={INK} strokeWidth=".9" opacity=".4" />
      </g>
      <g transform="translate(88 22) rotate(6)">
        <rect width="72" height="46" fill="#F1E7D6" stroke={INK} strokeWidth="1.2" />
        <path d="M0 0l36 25L72 0" fill="none" stroke={INK} strokeWidth="1" opacity=".45" />
        <circle cx="36" cy="30" r="8" fill="#C98F91" stroke={INK} strokeWidth="1" />
        <text x="36" y="33.5" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="9" fontStyle="italic" fill={CREAM}>
          D
        </text>
      </g>
      <g transform="translate(26 8)">
        <path d="M0 26 22 4l8 4-18 22Z" fill="#6B5A50" stroke={INK} strokeWidth="1.1" />
        <path d="M22 4l5-3 3 4-3 2Z" fill="#D8B68B" stroke={INK} strokeWidth="1" />
      </g>
      <g transform="translate(138 52)">
        <rect width="38" height="14" rx="3" fill="#9C7049" stroke={INK} strokeWidth="1.2" />
        <rect x="6" y="-9" width="26" height="11" rx="2" fill={WOOD_LIGHT} stroke={INK} strokeWidth="1.1" />
        <rect x="10" y="-22" width="18" height="14" rx="2" fill={WOOD} stroke={INK} strokeWidth="1.1" />
      </g>
    </svg>
  )
}

export function LampArt() {
  return (
    <svg className="art-lamp" viewBox="0 0 140 190" role="img" aria-label="A pendant lamp with a cream shade.">
      <path d="M70 0v54" stroke={INK} strokeWidth="2" />
      <path d="M30 100c0-26 18-46 40-46s40 20 40 46Z" fill="#E9DDCC" stroke={INK} strokeWidth="2" />
      <path d="M24 100h92" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M40 74c4-12 14-18 30-18" fill="none" stroke="#FBF7EE" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <ellipse cx="70" cy="146" rx="47" ry="10" fill="#F2CE8C" opacity=".22" />
      <circle cx="70" cy="116" r="9" fill="#F2CE8C" />
    </svg>
  )
}
