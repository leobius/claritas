import type { ReactElement } from 'react'
import type { Illustration as IllustrationId } from '../content/types'

const GOLD = '#e8cf8f'
const FLAME = '#ffd37a'

function Flame({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y - 4} rx={9} ry={14} fill={FLAME} opacity={0.18} />
      <path d={`M${x} ${y - 14} C ${x + 5} ${y - 6}, ${x + 4} ${y}, ${x} ${y} C ${x - 4} ${y}, ${x - 5} ${y - 6}, ${x} ${y - 14} Z`} fill={FLAME} />
    </g>
  )
}

function Candle({ x, y, h, fill }: { x: number; y: number; h: number; fill: string }) {
  return (
    <g>
      <rect x={x - 5} y={y - h} width={10} height={h} rx={1.5} fill={fill} stroke={GOLD} strokeWidth={0.8} />
      <line x1={x} y1={y - h} x2={x} y2={y - h - 4} stroke={GOLD} strokeWidth={1} />
      <Flame x={x} y={y - h - 4} />
    </g>
  )
}

function AdventWreath() {
  return (
    <g>
      <Candle x={38} y={112} h={42} fill="#5b3a6e" />
      <Candle x={54} y={118} h={46} fill="#5b3a6e" />
      <Candle x={70} y={118} h={46} fill="#c98aa0" />
      <Candle x={86} y={112} h={42} fill="#5b3a6e" />
      <ellipse cx={62} cy={116} rx={44} ry={12} fill="none" stroke="#6f8a4f" strokeWidth={7} />
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2
        const cx = 62 + Math.cos(a) * 44
        const cy = 116 + Math.sin(a) * 12
        return <ellipse key={i} cx={cx} cy={cy} rx={6} ry={2.6} fill="#8aa465" transform={`rotate(${(a * 180) / Math.PI + 30} ${cx} ${cy})`} />
      })}
      {[24, 50, 78, 100].map((x) => (
        <circle key={x} cx={x} cy={x % 2 ? 124 : 109} r={2.4} fill="#a3322f" />
      ))}
    </g>
  )
}

function Rays({ cx, cy, r1, r2, count = 16 }: { cx: number; cy: number; r1: number; r2: number; count?: number }) {
  return (
    <g stroke={GOLD} strokeWidth={0.8} opacity={0.55}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2
        return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} />
      })}
    </g>
  )
}

function Star() {
  const points = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? 30 : 9
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2
    return `${62 + Math.cos(a) * r},${62 + Math.sin(a) * r}`
  }).join(' ')
  return (
    <g>
      <Rays cx={62} cy={62} r1={34} r2={52} count={24} />
      <polygon points={points} fill={GOLD} />
      <path d="M62 92 L62 140" stroke={GOLD} strokeWidth={1.2} strokeDasharray="2 4" />
    </g>
  )
}

function Cross() {
  return (
    <g>
      <Rays cx={62} cy={58} r1={22} r2={50} count={20} />
      <path d="M57 22 h10 v26 h22 v10 h-22 v68 h-10 v-68 h-22 v-10 h22 z" fill={GOLD} />
      <path d="M30 132 q32 -14 64 0" fill="none" stroke={GOLD} strokeWidth={1.2} />
    </g>
  )
}

function Lily() {
  const bloom = (x: number, y: number, s: number) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#f4ead2" stroke={GOLD} strokeWidth={0.8}>
      <path d="M0 0 C -14 -6, -16 -22, -4 -30 C -4 -18, -2 -8, 0 0 Z" />
      <path d="M0 0 C 14 -6, 16 -22, 4 -30 C 4 -18, 2 -8, 0 0 Z" />
      <path d="M0 0 C -4 -14, -2 -28, 0 -34 C 2 -28, 4 -14, 0 0 Z" />
    </g>
  )
  return (
    <g>
      <path d="M62 140 C 62 100, 60 70, 62 40" stroke="#8aa465" strokeWidth={2} fill="none" />
      <path d="M62 104 C 50 96, 44 88, 42 78" stroke="#8aa465" strokeWidth={1.6} fill="none" />
      <path d="M62 90 C 74 84, 80 74, 82 64" stroke="#8aa465" strokeWidth={1.6} fill="none" />
      <ellipse cx={52} cy={120} rx={10} ry={3} fill="#8aa465" transform="rotate(-35 52 120)" />
      <ellipse cx={72} cy={112} rx={10} ry={3} fill="#8aa465" transform="rotate(35 72 112)" />
      {bloom(62, 46, 1)}
      {bloom(42, 80, 0.75)}
      {bloom(82, 66, 0.75)}
    </g>
  )
}

function Palm() {
  return (
    <g stroke="#8aa465" fill="none" strokeLinecap="round">
      <path d="M44 140 C 56 110, 70 70, 86 28" strokeWidth={2} />
      {Array.from({ length: 12 }, (_, i) => {
        const t = i / 12
        const x = 44 + 42 * t
        const y = 140 - 112 * t
        const len = 24 - i
        return (
          <g key={i}>
            <path d={`M${x} ${y} q ${-len} ${-2} ${-len - 4} ${-12}`} strokeWidth={1.4} />
            <path d={`M${x} ${y} q ${len - 2} ${6} ${len + 6} ${-2}`} strokeWidth={1.4} />
          </g>
        )
      })}
    </g>
  )
}

function Dove() {
  return (
    <g>
      <Rays cx={62} cy={60} r1={26} r2={56} count={22} />
      <g fill="#f4ead2" stroke={GOLD} strokeWidth={0.8}>
        <path d="M62 52 C 40 30, 22 34, 14 40 C 30 42, 42 50, 56 62 Z" />
        <path d="M62 52 C 84 30, 102 34, 110 40 C 94 42, 82 50, 68 62 Z" />
        <path d="M56 62 C 54 74, 58 84, 62 92 C 66 84, 70 74, 68 62 C 66 56, 58 56, 56 62 Z" />
        <path d="M58 90 L62 104 L66 90 Z" />
      </g>
      <circle cx={62} cy={60} r={3.2} fill="#f4ead2" stroke={GOLD} strokeWidth={0.8} />
    </g>
  )
}

function Chalice() {
  return (
    <g>
      <Rays cx={62} cy={44} r1={16} r2={34} count={18} />
      <circle cx={62} cy={44} r={13} fill="#f4ead2" stroke={GOLD} strokeWidth={1} />
      <path d="M57 44 h10 M62 39 v10" stroke="#b08a3e" strokeWidth={1.4} />
      <path d="M38 62 h48 C 86 86, 74 96, 62 96 C 50 96, 38 86, 38 62 Z" fill={GOLD} />
      <path d="M58 96 h8 v18 h-8 z" fill={GOLD} />
      <circle cx={62} cy={106} r={5} fill={GOLD} />
      <path d="M44 132 C 50 120, 74 120, 80 132 Z" fill={GOLD} />
    </g>
  )
}

function Crown() {
  return (
    <g>
      <Rays cx={62} cy={70} r1={30} r2={56} count={22} />
      <path d="M30 96 L26 54 L44 72 L62 44 L80 72 L98 54 L94 96 Z" fill={GOLD} />
      <rect x={30} y={96} width={64} height={12} fill={GOLD} />
      {[42, 62, 82].map((x) => (
        <circle key={x} cx={x} cy={102} r={3} fill="#a3322f" />
      ))}
      <path d="M62 30 v14 M56 36 h12" stroke={GOLD} strokeWidth={2.4} />
    </g>
  )
}

function SingleCandle() {
  return (
    <g>
      <circle cx={62} cy={42} r={34} fill={FLAME} opacity={0.08} />
      <Candle x={62} y={128} h={70} fill="#f4ead2" />
      <path d="M40 130 h44" stroke={GOLD} strokeWidth={2} />
    </g>
  )
}

function Branch() {
  return (
    <g stroke="#8aa465" fill="#8aa465" strokeLinecap="round">
      <path d="M30 130 C 50 100, 70 70, 96 34" strokeWidth={2} fill="none" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10
        const x = 30 + 66 * t
        const y = 130 - 96 * t
        const side = i % 2 === 0 ? -1 : 1
        return <ellipse key={i} cx={x + side * 8} cy={y + 2} rx={9} ry={3.2} transform={`rotate(${side * 40 - 50} ${x + side * 8} ${y + 2})`} />
      })}
      {[0.35, 0.65].map((t) => (
        <circle key={t} cx={30 + 66 * t + 6} cy={130 - 96 * t + 10} r={3.4} fill="#3d4a2c" stroke="none" />
      ))}
    </g>
  )
}

const DRAWINGS: Readonly<Record<IllustrationId, () => ReactElement>> = {
  'coroa-do-advento': AdventWreath,
  estrela: Star,
  cruz: Cross,
  lirio: Lily,
  palma: Palm,
  pomba: Dove,
  calice: Chalice,
  coroa: Crown,
  vela: SingleCandle,
  ramo: Branch,
}

export function Illustration({ id }: { id: IllustrationId }) {
  const Drawing = DRAWINGS[id]
  return (
    <svg viewBox="0 0 124 150" className="illustration" aria-hidden="true">
      <defs>
        <radialGradient id="medallion-bg" cx="50%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#5a3d22" />
          <stop offset="60%" stopColor="#2e1d10" />
          <stop offset="100%" stopColor="#170e07" />
        </radialGradient>
      </defs>
      <rect width="124" height="150" fill="url(#medallion-bg)" />
      <Drawing />
    </svg>
  )
}
