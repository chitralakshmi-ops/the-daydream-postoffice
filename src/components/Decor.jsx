import { useId } from 'react'

/* ------------------------------------------------------------------ motifs
   Small hand-drawn line illustrations. Ink lines, one accent wash. */

const ink = '#51423C'

export function Motif({ name, className = '', size = 46 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: ink,
    strokeWidth: 1.15,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: `motif ${className}`,
    'aria-hidden': true,
  }
  switch (name) {
    case 'peony':
      return (
        <svg {...common}>
          <path d="M24 30c-4.4-2.4-6.6-5.4-6.6-8.6 0-2.6 1.9-4.4 4-4.4 1.1 0 2 .5 2.6 1.3.6-.8 1.5-1.3 2.6-1.3 2.1 0 4 1.8 4 4.4 0 3.2-2.2 6.2-6.6 8.6Z" />
          <path d="M24 30c-5.3.4-8.6-.8-10-3.4-1-1.9-.4-3.8 1-4.6" opacity=".7" />
          <path d="M24 30c5.3.4 8.6-.8 10-3.4 1-1.9.4-3.8-1-4.6" opacity=".7" />
          <path d="M24 30v9" />
          <path d="M24 34c-2.6-1.4-4.2-3.2-4.8-5.4M24 34c2.6-1.4 4.2-3.2 4.8-5.4" opacity=".55" />
          <path d="M14 21.5c2.6-.6 4.4-.2 5.6 1M34 21.5c-2.6-.6-4.4-.2-5.6 1" opacity=".5" />
        </svg>
      )
    case 'teacup':
      return (
        <svg {...common}>
          <path d="M11 20h20v7.5c0 4.7-3.8 8.5-8.5 8.5h-3C14.8 36 11 32.2 11 27.5V20Z" />
          <path d="M31 22.5h3.2c2.1 0 3.8 1.7 3.8 3.8v.4c0 2.1-1.7 3.8-3.8 3.8H31" />
          <path d="M8.5 39.5h24" />
          <path d="M17 15c-1.4-1.6-.2-3 .4-4.2.7-1.4.5-2.8-.6-3.8M24 15c-1.4-1.6-.2-3 .4-4.2.7-1.4.5-2.8-.6-3.8" opacity=".6" />
        </svg>
      )
    case 'knot':
      return (
        <svg {...common}>
          <path d="M9 24c0-7 6-11 12-8s9 13 3 16-14-1-13-8 9-11 15-7 6 12 1 15" />
          <path d="M14 32.5 10 37M34 13.5l3.5-4" opacity=".5" />
        </svg>
      )
    case 'paperBoat':
      return (
        <svg {...common}>
          <path d="M7 28.5 24 22l17 6.5-6.5 8.5h-21L7 28.5Z" />
          <path d="M24 22V8l11 14M24 15.5 16 22" />
          <path d="M4 41.5c3-2 5.5-2 8.5 0s5.5 2 8.5 0 5.5-2 8.5 0 5.5 2 8.5 0" opacity=".6" />
        </svg>
      )
    case 'lantern':
      return (
        <svg {...common}>
          <path d="M24 5v4M19 9h10M17 13h14l3 20c.3 2.2-1.4 4-3.6 4H17.6c-2.2 0-3.9-1.8-3.6-4l3-20Z" />
          <path d="M15 24c3 1.6 6 2.4 9 2.4s6-.8 9-2.4" opacity=".55" />
          <path d="M21 31.5h6M24 31.5V37M21 43h6" />
          <path d="M35.5 8.5c.7.8 1.4 1.5 1.4 2.4a1.4 1.4 0 0 1-2.8 0c0-.9.7-1.6 1.4-2.4Z" fill="#C98F91" stroke="none" opacity=".8" />
        </svg>
      )
    case 'star':
    default:
      return (
        <svg {...common}>
          <path d="M24 6c.8 8.6 3.4 11.2 12 12-8.6.8-11.2 3.4-12 12-.8-8.6-3.4-11.2-12-12 8.6-.8 11.2-3.4 12-12Z" />
          <path d="M35 31c.4 3.8 1.6 5 5.4 5.4-3.8.4-5 1.6-5.4 5.4-.4-3.8-1.6-5-5.4-5.4 3.8-.4 5-1.6 5.4-5.4Z" opacity=".55" />
          <path d="M12 34c.3 2.5 1 3.2 3.5 3.5-2.5.3-3.2 1-3.5 3.5-.3-2.5-1-3.2-3.5-3.5 2.5-.3 3.2-1 3.5-3.5Z" opacity=".4" />
        </svg>
      )
  }
}

/* ------------------------------------------------------------------ stamps */

const STAMP_ART = {
  tulip: (
    <>
      <path d="M36 52c-4-2-6-5-6-8 0-2 1.4-3.5 3-3.5.9 0 1.6.4 2 1 .4-.6 1.1-1 2-1 1.6 0 3 1.5 3 3.5 0 3-2 6-4 8Z" />
      <path d="M36 52v8M36 56c-2-1-3-2.3-3.6-3.8M36 56c2-1 3-2.3 3.6-3.8" />
    </>
  ),
  moon: (
    <>
      <path d="M42 44a10 10 0 1 1-9-14 8 8 0 0 0 9 14Z" />
      <path d="M46 48c.3 2.2 1 2.9 3.2 3.2-2.2.3-2.9 1-3.2 3.2-.3-2.2-1-2.9-3.2-3.2 2.2-.3 2.9-1 3.2-3.2Z" />
    </>
  ),
  swallow: (
    <>
      <path d="M28 50c4-2 8-5 11-10 2 3 5 4 9 3-1 5-4 8-9 9-3 .6-5 2-6 5-1-3-3-5-6-5-.7 0-1.3-.7-1-1.4.2-.5.8-.7 2-.6Z" />
      <path d="M36 44c1 1.6 1.4 3 1.4 4.4" opacity=".6" />
    </>
  ),
  fern: (
    <>
      <path d="M36 62V38M36 46c-4-1-6-3-7-6M36 46c4-1 6-3 7-6M36 54c-3-1-5-2.6-6-5M36 54c3-1 5-2.6 6-5" />
      <path d="M29 36c-2-3-2-5.5-.6-8M43 36c2-3 2-5.5.6-8" opacity=".5" />
    </>
  ),
}

export function Stamp({ variant = 'tulip', className = '', size = 74, label = 'PAR AVION' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={`stamp ${className}`}
      width={size}
      height={size * 1.24}
      viewBox="0 0 72 90"
      role="img"
      aria-label="Postage stamp"
    >
      <defs>
        <mask id={`perf-${id}`}>
          <rect x="0" y="0" width="72" height="90" fill="#fff" />
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={`t${i}`} cx={4 + i * 8.2} cy="2" r="2.6" fill="#000" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={`b${i}`} cx={4 + i * 8.2} cy="88" r="2.6" fill="#000" />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <circle key={`l${i}`} cx="2" cy={4 + i * 8.2} r="2.6" fill="#000" />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <circle key={`r${i}`} cx="70" cy={4 + i * 8.2} r="2.6" fill="#000" />
          ))}
        </mask>
      </defs>
      <g mask={`url(#perf-${id})`}>
        <rect width="72" height="90" fill="#E9DDCC" />
        <rect x="5" y="5" width="62" height="80" fill="none" stroke={ink} strokeWidth=".7" opacity=".55" />
        <g fill="none" stroke={ink} strokeWidth="1.05" strokeLinecap="round" transform="translate(36 45) scale(1.16) translate(-36 -47)">
          {STAMP_ART[variant] || STAMP_ART.tulip}
        </g>
        <text x="36" y="72" textAnchor="middle" fontSize="6" letterSpacing="1.1" fill={ink} fontFamily="DM Sans, sans-serif" opacity=".75">
          {label}
        </text>
        <text x="36" y="81" textAnchor="middle" fontSize="7.5" fill="#C98F91" fontFamily="Cormorant Garamond, serif" fontStyle="italic">
          Daydream
        </text>
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ postmark */

export function Postmark({ className = '', text = 'DAYDREAM / 11', size = 108 }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={`postmark ${className}`}
      width={size}
      height={size * 0.72}
      viewBox="0 0 150 108"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <path id={`arc-${id}`} d="M22 52a31 31 0 0 1 62 0" />
      </defs>
      <circle cx="53" cy="54" r="30" stroke={ink} strokeWidth="1.1" opacity=".55" />
      <circle cx="53" cy="54" r="24" stroke={ink} strokeWidth=".7" opacity=".35" />
      <text fontSize="7.4" fill={ink} fontFamily="DM Sans, sans-serif" letterSpacing="1.6" opacity=".7">
        <textPath href={`#arc-${id}`} startOffset="50%" textAnchor="middle">
          DAYDREAM P.O.
        </textPath>
      </text>
      <text x="53" y="57" textAnchor="middle" fontSize="8" fill={ink} fontFamily="DM Sans, sans-serif" letterSpacing="1" opacity=".7">
        {text.split(' / ')[0]}
      </text>
      <text x="53" y="66" textAnchor="middle" fontSize="6" fill={ink} fontFamily="DM Sans, sans-serif" letterSpacing="1.4" opacity=".45">
        {text.split(' / ')[1] || ''}
      </text>
      <path d="M86 44h52M86 52h58M86 60h46M86 68h54" stroke={ink} strokeWidth="1" opacity=".32" strokeLinecap="round" strokeDasharray="1 3" />
    </svg>
  )
}

/* ------------------------------------------------------------------ sprigs */

export function Sprig({ className = '', flip = false, size = 120, accent = '#A9B7A0' }) {
  return (
    <svg
      className={`sprig ${className}`}
      width={size}
      height={size * 1.35}
      viewBox="0 0 90 122"
      fill="none"
      stroke={ink}
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M45 120C45 96 43 70 38 48" />
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 100 - i * 12
        return (
          <g key={i}>
            <path d={`M${41 - i * 0.6} ${y}c-9-3-14-9-15-17 8 0 14 5 15 17Z`} fill={accent} fillOpacity={i % 2 ? '.28' : '.16'} />
            <path d={`M${43 + i * 0.3} ${y - 6}c9-3 14-9 15-17-8 0-14 5-15 17Z`} fill={accent} fillOpacity={i % 2 ? '.16' : '.28'} />
          </g>
        )
      })}
      <path d="M38 48c-2-8 0-14 6-18 3 7 1 13-6 18Z" fill={accent} fillOpacity=".3" />
      <path d="M34 30c8-4 12-9 13-16 4 6 4 12-1 17" opacity=".8" />
      <circle cx="52" cy="16" r="4.4" fill="#C98F91" fillOpacity=".32" />
      <circle cx="52" cy="16" r="1.4" fill={ink} fillOpacity=".4" stroke="none" />
    </svg>
  )
}

export function Dots({ className = '' }) {
  return (
    <svg className={`dots-deco ${className}`} width="116" height="10" viewBox="0 0 116 10" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, i) => (
        <circle key={i} cx={3 + i * 5.8} cy="5" r="1.25" fill={ink} opacity={i > 17 ? '.15' : '.4'} />
      ))}
    </svg>
  )
}

export function WaxSeal({ className = '', size = 62, initial = 'D' }) {
  return (
    <svg className={`wax ${className}`} width={size} height={size} viewBox="0 0 62 62" aria-hidden="true">
      <path
        d="M31 5c5 0 6 4 11 5s9 0 11 5-2 8 0 13 4 7 0 11-7 2-9 7-2 10-7 11-7-3-12-3-8 4-12 1-3-8-6-12-8-5-8-10 4-6 6-11-1-9 3-12 8 1 12-2 6-3 11-3Z"
        fill="#C98F91"
        fillOpacity=".85"
      />
      <path
        d="M31 9c4 0 5 3 9 4s7 0 9 4-2 6 0 10 3 6 0 9-5 2-7 5-2 8-6 9-6-2-9-2-7 3-10 1-2-6-5-9-6-4-6-8 3-5 5-8-1-7 2-9 6 1 9-1 5-5 9-5Z"
        fill="none"
        stroke="#F5EFE5"
        strokeOpacity=".5"
        strokeWidth=".8"
      />
      <text x="31" y="39" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="24" fontStyle="italic" fill="#F5EFE5" fillOpacity=".92">
        {initial}
      </text>
    </svg>
  )
}

export function EnvelopeFront({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 360 240" fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path d="M0 240 140 120M360 240 220 120" stroke={ink} strokeOpacity=".18" />
      <path d="M0 0h360v240H0z" fill="none" />
    </svg>
  )
}
