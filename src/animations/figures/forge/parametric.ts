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

export function ring(center: Point3, radiusX: number, radiusY: number, thickness: number, segments = 14, sides = 4): Surface {
  return sweep(segments, sides, (u, v) => {
    const a = u * Math.PI * 2
    const b = v * Math.PI * 2
    const normal: Point3 = [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), -Math.sin(b)]
    return {
      point: [center[0] + radiusX * Math.cos(a) + thickness * normal[0], center[1] + radiusY * Math.sin(a) + thickness * normal[1], center[2] + thickness * normal[2]],
      normal,
    }
  })
}
