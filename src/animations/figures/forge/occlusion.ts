const CELL = 0.012
const RAYS = 40
const REACH = 0.2
const START = 1.6
const STRIDE = 0.8
const FULL = 255
const GOLDEN = Math.PI * (3 - Math.sqrt(5))

interface Solid {
  readonly position: ArrayLike<number>
  readonly normal: ArrayLike<number>
  readonly index: ArrayLike<number>
}

interface Grid {
  readonly min: readonly [number, number, number]
  readonly size: readonly [number, number, number]
  readonly filled: Uint8Array
}

const DIRECTIONS = Array.from({ length: RAYS }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / RAYS
  const radius = Math.sqrt(1 - y * y)
  return [Math.cos(i * GOLDEN) * radius, y, Math.sin(i * GOLDEN) * radius] as const
})

function boundsOf(position: ArrayLike<number>): { min: [number, number, number]; max: [number, number, number] } {
  const min: [number, number, number] = [Infinity, Infinity, Infinity]
  const max: [number, number, number] = [-Infinity, -Infinity, -Infinity]
  for (let i = 0; i < position.length; i++) {
    min[i % 3] = Math.min(min[i % 3], position[i])
    max[i % 3] = Math.max(max[i % 3], position[i])
  }
  return { min, max }
}

function cellAt(grid: Grid, x: number, y: number, z: number): number {
  const ix = Math.floor((x - grid.min[0]) / CELL)
  const iy = Math.floor((y - grid.min[1]) / CELL)
  const iz = Math.floor((z - grid.min[2]) / CELL)
  if (ix < 0 || iy < 0 || iz < 0 || ix >= grid.size[0] || iy >= grid.size[1] || iz >= grid.size[2]) return -1
  return ix + grid.size[0] * (iy + grid.size[1] * iz)
}

function voxelize({ position, index }: Solid): Grid {
  const { min, max } = boundsOf(position)
  const cells = (axis: number) => Math.ceil((max[axis] - min[axis]) / CELL) + 1
  const size: [number, number, number] = [cells(0), cells(1), cells(2)]
  const grid: Grid = { min, size, filled: new Uint8Array(size[0] * size[1] * size[2]) }
  const corner = (i: number, axis: number) => position[index[i] * 3 + axis]
  for (let t = 0; t < index.length; t += 3) {
    const span = Math.max(...[0, 1, 2].map((axis) => Math.max(corner(t, axis), corner(t + 1, axis), corner(t + 2, axis)) - Math.min(corner(t, axis), corner(t + 1, axis), corner(t + 2, axis))))
    const steps = Math.max(1, Math.ceil((span / CELL) * 1.5))
    for (let a = 0; a <= steps; a++) {
      for (let b = 0; b <= steps - a; b++) {
        const u = a / steps
        const v = b / steps
        const point = (axis: number) => corner(t, axis) * (1 - u - v) + corner(t + 1, axis) * u + corner(t + 2, axis) * v
        const cell = cellAt(grid, point(0), point(1), point(2))
        if (cell >= 0) grid.filled[cell] = 1
      }
    }
  }
  return grid
}

function openness(grid: Grid, p: readonly number[], n: readonly number[]): number {
  let open = 0
  let total = 0
  for (const direction of DIRECTIONS) {
    const facing = direction[0] * n[0] + direction[1] * n[1] + direction[2] * n[2]
    if (facing <= 0.08) continue
    total += facing
    let blocked = 0
    for (let d = CELL * START; d < REACH; d += CELL * STRIDE) {
      const cell = cellAt(grid, p[0] + n[0] * CELL * START + direction[0] * d, p[1] + n[1] * CELL * START + direction[1] * d, p[2] + n[2] * CELL * START + direction[2] * d)
      if (cell < 0 || grid.filled[cell] === 0) continue
      blocked = 1 - d / REACH
      break
    }
    open += facing * (1 - blocked)
  }
  return total === 0 ? 1 : open / total
}

export function shadeOf(solid: Solid): Uint8Array {
  const grid = voxelize(solid)
  return Uint8Array.from({ length: solid.position.length / 3 }, (_, i) => {
    const at = (source: ArrayLike<number>) => [source[i * 3], source[i * 3 + 1], source[i * 3 + 2]]
    return Math.round(FULL * openness(grid, at(solid.position), at(solid.normal)))
  })
}
