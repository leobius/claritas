export type Point3 = readonly [number, number, number]
export type Sdf = (x: number, y: number, z: number) => number

const FAR = 1e3
const TINY = 1e-9

export function smoothMin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

export function smoothMax(a: number, b: number, k: number): number {
  return -smoothMin(-a, -b, k)
}

export function ellipsoid(center: Point3, radius: Point3): Sdf {
  return (x, y, z) => {
    const px = (x - center[0]) / radius[0]
    const py = (y - center[1]) / radius[1]
    const pz = (z - center[2]) / radius[2]
    const k0 = Math.hypot(px, py, pz)
    const k1 = Math.hypot(px / radius[0], py / radius[1], pz / radius[2])
    return k1 < TINY ? -Math.min(...radius) : (k0 * (k0 - 1)) / k1
  }
}

export function segmentDistance(p: Point3, a: Point3, b: Point3): { readonly distance: number; readonly along: number } {
  const bx = b[0] - a[0]
  const by = b[1] - a[1]
  const bz = b[2] - a[2]
  const px = p[0] - a[0]
  const py = p[1] - a[1]
  const pz = p[2] - a[2]
  const along = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / Math.max(TINY, bx * bx + by * by + bz * bz)))
  return { distance: Math.hypot(px - bx * along, py - by * along, pz - bz * along), along }
}

export function limb(a: Point3, b: Point3, radiusA: number, radiusB: number): Sdf {
  return (x, y, z) => {
    const { distance, along } = segmentDistance([x, y, z], a, b)
    return distance - (radiusA + (radiusB - radiusA) * along)
  }
}

export function blend(k: number, ...parts: readonly Sdf[]): Sdf {
  return (x, y, z) => parts.reduce((d, f) => smoothMin(d, f(x, y, z), k), FAR)
}

export function union(...parts: readonly Sdf[]): Sdf {
  return (x, y, z) => parts.reduce((d, f) => Math.min(d, f(x, y, z)), FAR)
}

export function intersect(k: number, ...parts: readonly Sdf[]): Sdf {
  return (x, y, z) => parts.reduce((d, f) => smoothMax(d, f(x, y, z), k), -FAR)
}

export function subtract(k: number, body: Sdf, ...holes: readonly Sdf[]): Sdf {
  return (x, y, z) => holes.reduce((d, hole) => smoothMax(d, -hole(x, y, z), k), body(x, y, z))
}

export function grow(body: Sdf, amount: number): Sdf {
  return (x, y, z) => body(x, y, z) - amount
}

export const above =
  (level: number): Sdf =>
  (_x, y) =>
    level - y

export const below =
  (level: number, tiltZ = 0): Sdf =>
  (_x, y, z) =>
    y - level + z * tiltZ

export function polygonDistance(points: readonly (readonly [number, number])[], x: number, y: number): number {
  let best = Infinity
  let inside = false
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[i]
    const [bx, by] = points[j]
    const ex = bx - ax
    const ey = by - ay
    const t = Math.min(1, Math.max(0, ((x - ax) * ex + (y - ay) * ey) / Math.max(TINY, ex * ex + ey * ey)))
    best = Math.min(best, Math.hypot(x - ax - ex * t, y - ay - ey * t))
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside
  }
  return inside ? -best : best
}
