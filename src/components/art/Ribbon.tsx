/** Silk ribbon band with a bow knot, drawn in an SVG sized by its container. */
export default function Ribbon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 800" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="silk" x1="0" x2="1">
          <stop offset="0" stopColor="#d9d3e0" /><stop offset=".3" stopColor="#f7f4fa" />
          <stop offset=".6" stopColor="#e4dfea" /><stop offset="1" stopColor="#c9c1d4" />
        </linearGradient>
        <filter id="silkgrain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" /><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .45 0 0 0 0 .55 0 0 0 .25 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
        <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity=".3" /></filter>
      </defs>
      <g filter="url(#shadow)">
        <rect x="40" width="80" height="800" fill="url(#silk)" opacity=".94" />
        <rect x="40" width="80" height="800" filter="url(#silkgrain)" />
      </g>
    </svg>
  )
}

export function Bow({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 140" aria-hidden>
      <defs>
        <linearGradient id="bowg" x1="0" x2="1"><stop offset="0" stopColor="#d6cfdd" /><stop offset=".5" stopColor="#faf8fc" /><stop offset="1" stopColor="#cdc5d8" /></linearGradient>
        <filter id="bs"><feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity=".35" /></filter>
      </defs>
      <g filter="url(#bs)" fill="url(#bowg)" stroke="#bdb4c9" strokeWidth="1">
        <path d="M100 70 C60 10 6 20 12 62 C16 100 70 90 100 70Z" />
        <path d="M100 70 C140 10 194 20 188 62 C184 100 130 90 100 70Z" />
        <path d="M92 76 L58 134 L82 126 L98 82Z" />
        <path d="M108 76 L142 134 L118 126 L102 82Z" />
        <ellipse cx="100" cy="72" rx="15" ry="13" />
        <path d="M48 52 Q70 40 92 66 M152 52 Q130 40 108 66" fill="none" stroke="#bdb4c9" />
      </g>
    </svg>
  )
}
