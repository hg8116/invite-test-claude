import { useId } from 'react'
import { Branch } from './Blossoms'
import { rng } from './rng'

const roofs = ['#b5552f', '#c4673a', '#a8452a', '#cf7a4a']
const walls = ['#f1d9c0', '#e8b9a0', '#f4e6d2', '#dca58c', '#e9c9a6', '#d98f7a']

function Village() {
  const r = rng(7)
  const out: React.ReactNode[] = []
  // terraces climbing from the sea (right) up the hill (left)
  for (let row = 0; row < 9; row++) {
    const y = 700 - row * 38
    const xMax = 330 - row * 12
    for (let x = -10 + row * 4; x < xMax; x += 30 + r() * 14) {
      const w = 26 + r() * 20, h = 26 + r() * 20
      const wall = walls[Math.floor(r() * walls.length)]
      const roof = roofs[Math.floor(r() * roofs.length)]
      out.push(
        <g key={`${row}-${x}`}>
          <rect x={x} y={y - h} width={w} height={h} fill={wall} />
          <rect x={x + w * 0.6} y={y - h} width={w * 0.4} height={h} fill="#00000018" />
          <polygon points={`${x - 3},${y - h} ${x + w / 2},${y - h - 13} ${x + w + 3},${y - h}`} fill={roof} />
          <rect x={x + w * 0.25} y={y - h * 0.65} width="5" height="8" fill="#5b6f8a" />
        </g>,
      )
      if (r() > 0.72) out.push(<ellipse key={`t${row}-${x}`} cx={x + w + 6} cy={y - 28} rx="7" ry="30" fill="#1f3326" />)
    }
  }
  // church tower
  out.push(
    <g key="tower">
      <rect x="96" y="372" width="26" height="92" fill="#ecd5b8" />
      <polygon points="92,372 109,340 126,372" fill="#b5552f" />
      <rect x="104" y="392" width="10" height="16" fill="#5b6f8a" />
    </g>,
  )
  return <>{out}</>
}

function Boats() {
  return (
    <g>
      {[[250, 560, 0.8], [310, 640, 1], [200, 700, 0.7]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <polygon points="0,0 0,-26 14,0" fill="#fff" />
          <polygon points="-2,0 -2,-20 -12,0" fill="#e6e2ea" />
          <path d="M-14 2 L16 2 L10 8 L-9 8Z" fill="#7a5a4a" />
        </g>
      ))}
    </g>
  )
}

/** Procedural palette-knife style Amalfi coast scene. Fills its container (slice). */
export default function CoastArt({ className = '', branches = true }: { className?: string; branches?: boolean }) {
  const id = useId().replace(/:/g, '')
  const r = rng(42)
  const strokes = Array.from({ length: 70 }, () => {
    const x = r() * 400, y = 430 + r() * 340, l = 18 + r() * 60
    return <path key={`${x}${y}`} d={`M${x} ${y} q${l / 2} ${-6 - r() * 6} ${l} ${(r() - 0.5) * 6}`} stroke={r() > 0.55 ? '#cfe0f5' : '#3f78c4'} strokeWidth={2 + r() * 3} strokeLinecap="round" fill="none" opacity={0.35 + r() * 0.4} />
  })
  return (
    <svg className={className} viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcd0ee" /><stop offset="1" stopColor="#f0dccf" />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b78c8" /><stop offset="1" stopColor="#173f82" />
        </linearGradient>
        <filter id={`${id}p`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
        </filter>
        <filter id={`${id}g`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" />
          <feColorMatrix values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .2  0 0 0 .35 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id}p)`}>
        <rect width="400" height="800" fill={`url(#${id}s)`} />
        <ellipse cx="300" cy="140" rx="120" ry="30" fill="#fff" opacity=".5" />
        <ellipse cx="90" cy="210" rx="90" ry="22" fill="#fff" opacity=".4" />
        {/* far headland */}
        <path d="M400 330 Q350 310 320 360 Q290 420 330 470 L400 520Z" fill="#8f6f58" />
        <path d="M400 320 Q360 300 335 345 Q380 340 400 360Z" fill="#6f8a55" />
        <rect y="440" width="400" height="360" fill={`url(#${id}w)`} />
        {strokes}
        <Boats />
        {/* hillside + village */}
        <path d="M-10 330 Q120 340 200 470 Q260 570 330 740 L-10 800Z" fill="#9c7a5e" />
        <path d="M-10 330 Q100 335 170 420 L-10 450Z" fill="#6f8a55" />
        <Village />
        {/* foreground rocks */}
        <path d="M400 560 Q330 600 300 690 Q290 760 330 800 L400 800Z" fill="#c98863" />
        <path d="M400 620 Q350 660 345 740 L400 780Z" fill="#e0a98a" />
        <ellipse cx="360" cy="590" rx="24" ry="40" fill="#1f3326" />
        {branches && (
          <>
            <Branch d={[-10, 20, 90, 70, 190, 40]} seed={11} n={12} flowers={5} />
            <Branch d={[-10, 740, 40, 700, 110, 690]} seed={5} n={8} flowers={4} />
          </>
        )}
      </g>
      {/* paper/canvas grain */}
      <rect width="400" height="800" filter={`url(#${id}g)`} opacity=".6" />
    </svg>
  )
}
