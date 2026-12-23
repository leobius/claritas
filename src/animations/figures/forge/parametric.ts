import type { Point3 } from './sdf'
import type { Surface } from './surfaceNets'

type Grid = (u: number, v: number) => { readonly point: Point3; readonly normal: Point3 }

function sweep(columns: number, rows: number, grid: Grid): Surface {
  const position: number[] = []
  const normal: number[] = []
  const index: number[] = []
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= columns; c++) {
      const sample = grid(c / columns, r / rows)
      position.push(...sample.point)
      normal.push(...sample.normal)
      if (r === rows || c === columns) continue
      const a = r * (columns + 1) + c
      const b = a + columns + 1
      index.push(a, a + 1, b, a + 1, b + 1, b)
    }
  }
  return { position, normal, index }
}

const squared = (value: number, roundness: number) => Math.sign(value) * Math.abs(value) ** roundness

export function ring(center: Point3, radiusX: number, radiusY: number, thickness: number, roundness = 1, segments = 20, sides = 4): Surface {
  return sweep(segments, sides, (u, v) => {
    const a = u * Math.PI * 2
    const b = v * Math.PI * 2
    const normal: Point3 = [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), -Math.sin(b)]
    return {
      point: [center[0] + radiusX * squared(Math.cos(a), roundness) + thickness * normal[0], center[1] + radiusY * squared(Math.sin(a), roundness) + thickness * normal[1], center[2] + thickness * normal[2]],
      normal,
    }
  })
}

const minus = (a: Point3, b: Point3): Point3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: Point3, b: Point3): Point3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: Point3): Point3 => {
  const length = Math.hypot(...a) || 1
  return [a[0] / length, a[1] / length, a[2] / length]
}

function rod(from: Point3, to: Point3, radius: number, sides: number): Surface {
  const along = unit(minus(to, from))
  const across = unit(cross(along, Math.abs(along[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]))
  const over = cross(along, across)
  return sweep(sides, 1, (u, v) => {
    const a = -u * Math.PI * 2
    const normal: Point3 = [0, 1, 2].map((i) => across[i] * Math.cos(a) + over[i] * Math.sin(a)) as unknown as Point3
    const center = v === 0 ? from : to
    return { point: [center[0] + radius * normal[0], center[1] + radius * normal[1], center[2] + radius * normal[2]], normal }
  })
}

export function wire(points: readonly Point3[], radius: number, sides = 6): Surface {
  return points.slice(1).reduce<Surface>(
    (all, point, i) => {
      const { position, normal, index } = rod(points[i], point, radius, sides)
      const start = all.position.length / 3
      return { position: [...all.position, ...position], normal: [...all.normal, ...normal], index: [...all.index, ...index.map((v) => v + start)] }
    },
    { position: [], normal: [], index: [] },
  )
}
