import { seededRandom } from './random'

export interface Point {
  readonly x: number
  readonly y: number
}

export type Corner = readonly [number, number]

export interface Pane {
  readonly center: Point
  readonly corners: readonly Corner[]
}

interface GlassOptions {
  readonly seed: string
  readonly aspect: number
  readonly count: number
  readonly focus: Point
}

const WINDOW: readonly Corner[] = [[0, 0], [1, 0], [1, 1], [0, 1]]
const CANDIDATES = 14
const EDGE_SPACING = 2.4
const SPREAD = 0.55
const FARTHEST = Math.SQRT2

function clipToNearest(corners: readonly Corner[], own: Point, other: Point, aspect: number): readonly Corner[] {
  const middle = { x: (own.x + other.x) / 2, y: (own.y + other.y) / 2 }
  const normal = { x: other.x - own.x, y: (other.y - own.y) / aspect ** 2 }
  const side = ([x, y]: Corner) => (x - middle.x) * normal.x + (y - middle.y) * normal.y
  return corners.flatMap((corner, index): readonly Corner[] => {
    const next = corners[(index + 1) % corners.length] ?? corner
    const [a, b] = [side(corner), side(next)]
    const kept: readonly Corner[] = a <= 0 ? [corner] : []
    if (a * b >= 0) return kept
    const share = a / (a - b)
    return [...kept, [corner[0] + (next[0] - corner[0]) * share, corner[1] + (next[1] - corner[1]) * share]]
  })
}

function scatter({ seed, aspect, count, focus }: GlassOptions): readonly Point[] {
  const random = seededRandom(seed)
  const spacing = (point: Point) => 1 + (EDGE_SPACING - 1) * Math.min(1, Math.hypot(point.x - focus.x, (point.y - focus.y) / aspect))
  const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, (a.y - b.y) / aspect)
  const addPoint = (points: readonly Point[]): readonly Point[] => {
    const tries = Array.from({ length: CANDIDATES }, () => ({ x: random(), y: random() }))
    const room = (point: Point) => Math.min(Infinity, ...points.map((placed) => distance(point, placed))) / spacing(point)
    const scored = tries.map((point) => ({ point, room: room(point) }))
    return [...points, scored.reduce((best, next) => (next.room > best.room ? next : best)).point]
  }
  return Array.from({ length: count }).reduce<readonly Point[]>(addPoint, [])
}

export function glassPanes(options: GlassOptions): readonly Pane[] {
  const points = scatter(options)
  return points.map((center) => ({
    center,
    corners: points.reduce<readonly Corner[]>((corners, other) => (other === center ? corners : clipToNearest(corners, center, other, options.aspect)), WINDOW),
  }))
}

export function paneProgress(center: Point, touch: Point, time: number): number {
  const delay = (Math.hypot(center.x - touch.x, center.y - touch.y) / FARTHEST) * SPREAD
  return Math.min(1, Math.max(0, (time - delay) / (1 - SPREAD)))
}
