import { rng } from './rng'

/** A leafy branch with white blossoms, drawn along a quadratic curve. */
export function Branch({ d, seed, n = 14, flowers = 5 }: { d: [number, number, number, number, number, number]; seed: number; n?: number; flowers?: number }) {
  const r = rng(seed)
  const [x0, y0, cx, cy, x1, y1] = d
  const pt = (t: number) => ({
    x: (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1,
    y: (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1,
  })
  const leaves = Array.from({ length: n }, (_, i) => {
    const p = pt((i + 0.5) / n)
    return { ...p, a: r() * 360, s: 0.8 + r() * 0.7, c: r() > 0.5 ? '#2c3b2e' : '#3d4f3a' }
  })
  const blooms = Array.from({ length: flowers }, (_, i) => {
    const p = pt((i + 0.8) / (flowers + 0.6))
    return { x: p.x + (r() - 0.5) * 26, y: p.y + (r() - 0.5) * 26, s: 0.8 + r() * 0.6, a: r() * 72 }
  })
  return (
    <g>
      <path d={`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`} stroke="#3a2f26" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {leaves.map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y} rx={15 * l.s} ry={5.5 * l.s} fill={l.c} transform={`rotate(${l.a} ${l.x} ${l.y})`} />
      ))}
      {blooms.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a}) scale(${b.s})`}>
          {[0, 72, 144, 216, 288].map(a => (
            <ellipse key={a} cx="0" cy="-8" rx="6.5" ry="9" fill="#fbf6ef" stroke="#d8c9c4" strokeWidth=".6" transform={`rotate(${a})`} />
          ))}
          <circle r="3" fill="#e2b04a" />
          <circle r="1.4" cx="1" cy="-1" fill="#b9792c" />
        </g>
      ))}
    </g>
  )
}
