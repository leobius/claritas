import type { LiturgicalColor } from '../liturgy/types'

export interface RosePiece {
  readonly path: string
  readonly fill: string
}

const PALETTES: Readonly<Record<LiturgicalColor, readonly string[]>> = {
  verde: ['#dcefca', '#a8d08a', '#6fa656', '#f4dd94', '#93c8cf'],
  roxo: ['#e5d7f5', '#b999de', '#8559b6', '#f1c4d6', '#8fa9e0'],
  rosa: ['#fde0e8', '#f4b4c8', '#de87a5', '#f9dda4', '#c8bff0'],
  branco: ['#fff2c4', '#f7da87', '#e8bf5b', '#cbdff5', '#f8cdbd'],
  vermelho: ['#ffd8c8', '#f29a83', '#ce4d43', '#f7cf7a', '#f5b2c2'],
  preto: ['#e4e1e8', '#b6b2c0', '#7b7785', '#dbc78f', '#a9b6ca'],
}

const PETAL_COUNTS = [8, 10, 12] as const
const FULL_TURN = Math.PI * 2
const HASH_SEED = 7
const HASH_STEP = 31
const HASH_LIMIT = 100003

export function dayHash(key: string): number {
  return [...key].reduce((hash, char) => (hash * HASH_STEP + char.charCodeAt(0)) % HASH_LIMIT, HASH_SEED)
}

const round = (value: number) => Number(value.toFixed(2))

function polar(radius: number, angle: number): string {
  return `${round(radius * Math.sin(angle))} ${round(-radius * Math.cos(angle))}`
}

export function petalPath(from: number, to: number, center: number, halfAngle: number): string {
  const shoulder = from + (to - from) * 0.68
  const lobe = shoulder * Math.sin(halfAngle)
  const left = center - halfAngle
  const right = center + halfAngle
  return [
    `M ${polar(from, left)}`,
    `L ${polar(shoulder, left)}`,
    `A ${round(lobe)} ${round(to - shoulder)} ${round((center * 180) / Math.PI)} 0 1 ${polar(shoulder, right)}`,
    `L ${polar(from, right)}`,
    'Z',
  ].join(' ')
}

export function circlePath(radius: number, distance: number, angle: number): string {
  const x = round(distance * Math.sin(angle))
  const y = round(-distance * Math.cos(angle))
  return `M ${round(x - radius)} ${y} a ${radius} ${radius} 0 1 0 ${radius * 2} 0 a ${radius} ${radius} 0 1 0 ${-radius * 2} 0 Z`
}

export function rosePieces(dayKey: string, color: LiturgicalColor): readonly RosePiece[] {
  const palette = PALETTES[color]
  const hash = dayHash(dayKey)
  const petals = PETAL_COUNTS[hash % PETAL_COUNTS.length]
  const slice = FULL_TURN / petals
  const shift = hash % palette.length
  const tone = (i: number) => palette[(i + shift) % palette.length]
  const ring = (build: (i: number) => RosePiece) => Array.from({ length: petals }, (_, i) => build(i))
  return [
    ...ring((i) => ({ path: petalPath(40, 90, i * slice, slice * 0.42), fill: tone(i % 2) })),
    ...ring((i) => ({ path: circlePath(6.2, 86, (i + 0.5) * slice), fill: tone(3) })),
    ...ring((i) => ({ path: petalPath(16, 39, (i + 0.5) * slice, slice * 0.42), fill: tone(2 + (i % 2) * 2) })),
    { path: circlePath(14, 0, 0), fill: '#fffaf0' },
  ]
}
