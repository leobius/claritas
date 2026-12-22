import type { Point3, Sdf } from './sdf'

export interface Surface {
  readonly position: readonly number[]
  readonly normal: readonly number[]
  readonly index: readonly number[]
}

const CORNERS = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => [c & 1, (c >> 1) & 1, (c >> 2) & 1] as const)
const EDGES: readonly (readonly [number, number])[] = CORNERS.flatMap((_, a) => [1, 2, 4].filter((bit) => !(a & bit)).map((bit) => [a, a | bit] as const))
const PROJECTION_STEPS = 2

function gradient(f: Sdf, x: number, y: number, z: number, e: number): Point3 {
  const gx = f(x + e, y, z) - f(x - e, y, z)
  const gy = f(x, y + e, z) - f(x, y - e, z)
  const gz = f(x, y, z + e) - f(x, y, z - e)
  const length = Math.hypot(gx, gy, gz) || 1
  return [gx / length, gy / length, gz / length]
}

function project(f: Sdf, start: Point3, step: number): Point3 {
  let [x, y, z] = start
  for (let i = 0; i < PROJECTION_STEPS; i++) {
    const g = gradient(f, x, y, z, step * 0.25)
    const d = Math.max(-step * 0.5, Math.min(step * 0.5, f(x, y, z)))
    x -= g[0] * d
    y -= g[1] * d
    z -= g[2] * d
  }
  return [x, y, z]
}

export function surfaceNets(f: Sdf, min: Point3, max: Point3, step: number): Surface {
  const [nx, ny, nz] = [0, 1, 2].map((axis) => Math.ceil((max[axis] - min[axis]) / step) + 1)
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  const grid = new Float32Array(nx * ny * nz)
  for (let k = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) grid[at(i, j, k)] = f(min[0] + i * step, min[1] + j * step, min[2] + k * step)
    }
  }

  const cell = new Int32Array(grid.length).fill(-1)
  const position: number[] = []
  const normal: number[] = []
  const placeVertex = (i: number, j: number, k: number) => {
    const values = CORNERS.map(([a, b, c]) => grid[at(i + a, j + b, k + c)])
    const sum = [0, 0, 0]
    let crossings = 0
    for (const [a, b] of EDGES) {
      if (values[a] < 0 === values[b] < 0) continue
      const t = values[a] / (values[a] - values[b])
      for (let axis = 0; axis < 3; axis++) sum[axis] += CORNERS[a][axis] + (CORNERS[b][axis] - CORNERS[a][axis]) * t
      crossings++
    }
    if (crossings === 0) return
    const start: Point3 = [min[0] + (i + sum[0] / crossings) * step, min[1] + (j + sum[1] / crossings) * step, min[2] + (k + sum[2] / crossings) * step]
    const p = project(f, start, step)
    cell[at(i, j, k)] = position.length / 3
    position.push(...p)
    normal.push(...gradient(f, p[0], p[1], p[2], step * 0.35))
  }
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) placeVertex(i, j, k)

  const index: number[] = []
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return
    index.push(...(flip ? [a, c, b, b, c, d] : [a, b, c, b, d, c]))
  }
  for (let k = 1; k < nz - 1; k++) {
    for (let j = 1; j < ny - 1; j++) {
      for (let i = 1; i < nx - 1; i++) {
        const inside = grid[at(i, j, k)] < 0
        const here = cell[at(i, j, k)]
        if (inside !== grid[at(i + 1, j, k)] < 0) quad(cell[at(i, j - 1, k - 1)], cell[at(i, j, k - 1)], cell[at(i, j - 1, k)], here, !inside)
        if (inside !== grid[at(i, j + 1, k)] < 0) quad(cell[at(i - 1, j, k - 1)], cell[at(i, j, k - 1)], cell[at(i - 1, j, k)], here, inside)
        if (inside !== grid[at(i, j, k + 1)] < 0) quad(cell[at(i - 1, j - 1, k)], cell[at(i, j - 1, k)], cell[at(i - 1, j, k)], here, !inside)
      }
    }
  }
  return { position, normal, index }
}
