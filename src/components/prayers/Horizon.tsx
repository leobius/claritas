import type { Sky } from '../../prayers/moment'

const SUN: Readonly<Record<Sky, { readonly x: number; readonly y: number; readonly r: number }>> = {
  aurora: { x: 250, y: 96, r: 30 },
  dia: { x: 276, y: 38, r: 20 },
  ocaso: { x: 250, y: 104, r: 34 },
  noite: { x: 280, y: 36, r: 14 },
}

const STARS = [
  [236, 16],
  [244, 62],
  [302, 72],
  [310, 14],
] as const

export function Horizon({ sky }: { readonly sky: Sky }) {
  const sun = SUN[sky]
  return (
    <svg className="moment-sky" viewBox="0 0 320 130" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <circle cx={sun.x} cy={sun.y} r={sun.r * 1.9} className="moment-halo" />
      <circle cx={sun.x} cy={sun.y} r={sun.r} className="moment-sun" />
      {sky === 'noite' && STARS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" className="moment-star" />)}
      <path d="M 0 130 V 116 Q 90 96 176 112 T 320 104 V 130 Z" className="moment-hill" />
      <path d="M 268 107 V 88 L 277 76 L 286 88 V 106 Z M 277 76 V 65 M 273 69 H 281" className="moment-chapel" />
    </svg>
  )
}
