import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  Euler,
  Matrix4,
  Quaternion,
  Vector2,
  Vector3,
  type ColorRepresentation,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export interface Place {
  readonly x?: number
  readonly y?: number
  readonly z?: number
  readonly rx?: number
  readonly ry?: number
  readonly rz?: number
  readonly sx?: number
  readonly sy?: number
  readonly sz?: number
}

export type Shade = (local: Vector3, bounds: { min: Vector3; max: Vector3 }) => number

const scratch = new Vector3()

function placement(place: Place): Matrix4 {
  return new Matrix4().compose(
    new Vector3(place.x ?? 0, place.y ?? 0, place.z ?? 0),
    new Quaternion().setFromEuler(new Euler(place.rx ?? 0, place.ry ?? 0, place.rz ?? 0)),
    new Vector3(place.sx ?? 1, place.sy ?? 1, place.sz ?? 1),
  )
}

function flatten(geometry: BufferGeometry): BufferGeometry {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry
  if (flat !== geometry) geometry.dispose()
  flat.deleteAttribute('uv')
  flat.deleteAttribute('normal')
  flat.computeBoundingBox()
  return flat
}

export function paint(geometry: BufferGeometry, color: ColorRepresentation, place: Place = {}, shade?: Shade): BufferGeometry {
  const flat = flatten(geometry)
  const base = new Color(color)
  const position = flat.getAttribute('position')
  const bounds = { min: flat.boundingBox!.min.clone(), max: flat.boundingBox!.max.clone() }
  const colors = new Float32Array(position.count * 3)
  for (let i = 0; i < position.count; i++) {
    const k = shade ? shade(scratch.fromBufferAttribute(position, i), bounds) : 1
    colors[i * 3] = base.r * k
    colors[i * 3 + 1] = base.g * k
    colors[i * 3 + 2] = base.b * k
  }
  flat.setAttribute('color', new BufferAttribute(colors, 3))
  return flat.applyMatrix4(placement(place))
}

export function faces(geometry: BufferGeometry, pick: (centroid: Vector3, index: number) => Color, place: Place = {}): BufferGeometry {
  const flat = flatten(geometry)
  const position = flat.getAttribute('position')
  const colors = new Float32Array(position.count * 3)
  const a = new Vector3()
  const b = new Vector3()
  for (let tri = 0; tri < position.count / 3; tri++) {
    a.set(0, 0, 0)
    for (let v = 0; v < 3; v++) a.add(b.fromBufferAttribute(position, tri * 3 + v))
    const tone = pick(a.divideScalar(3), tri)
    for (let v = 0; v < 3; v++) colors.set([tone.r, tone.g, tone.b], (tri * 3 + v) * 3)
  }
  flat.setAttribute('color', new BufferAttribute(colors, 3))
  return flat.applyMatrix4(placement(place))
}

export function mosaic(geometry: BufferGeometry, palette: readonly ColorRepresentation[], place: Place = {}, seed = 1): BufferGeometry {
  const tones = palette.map((c) => new Color(c))
  let state = seed
  return faces(
    geometry,
    () => {
      state = (state * 16807) % 2147483647
      return tones[state % tones.length]
    },
    place,
  )
}

export function moved(geometry: BufferGeometry, place: Place): BufferGeometry {
  return geometry.applyMatrix4(placement(place))
}

export const fadeUp: Shade = (p, b) => (p.y - b.min.y) / Math.max(1e-6, b.max.y - b.min.y)

export const radial: Shade = (p, b) => {
  const r = Math.max(b.max.x - b.min.x, b.max.y - b.min.y) / 2
  return Math.max(0, 1 - Math.hypot(p.x, p.y) / r) ** 1.5
}

export function merge(parts: BufferGeometry[]): BufferGeometry {
  const merged = mergeGeometries(parts, false)
  parts.forEach((part) => part.dispose())
  if (!merged) throw new Error('mergeGeometries failed')
  return merged
}

export function pointedArch(halfWidth: number, spring: number, apex: number, segments: number): Vector2[] {
  const rise = apex - spring
  const center = (rise * rise - halfWidth * halfWidth) / (2 * halfWidth)
  const radius = halfWidth + center
  const top = Math.atan2(rise, -center)
  const left: Vector2[] = []
  for (let i = 0; i <= segments; i++) {
    const angle = Math.PI + (top - Math.PI) * (i / segments)
    left.push(new Vector2(center + radius * Math.cos(angle), spring + radius * Math.sin(angle)))
  }
  const right = left
    .slice(0, -1)
    .reverse()
    .map((p) => new Vector2(-p.x, p.y))
  return [...left, ...right]
}

export function prism(top: Vector3, bottom: Vector3, width: number, depth: number, across: Vector3): BufferGeometry {
  const side = across.clone().normalize().multiplyScalar(width / 2)
  const axis = top.clone().sub(bottom).normalize()
  const other = axis.clone().cross(side).normalize().multiplyScalar(depth / 2)
  const corners = (c: Vector3) => [
    c.clone().add(side).add(other),
    c.clone().sub(side).add(other),
    c.clone().sub(side).sub(other),
    c.clone().add(side).sub(other),
  ]
  const t = corners(top)
  const b = corners(bottom)
  const quads = [0, 1, 2, 3].map((i) => {
    const j = (i + 1) % 4
    return [t[i], t[j], b[j], t[i], b[j], b[i]]
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(quads.flat().flatMap((v) => [v.x, v.y, v.z])), 3))
  return geometry
}

export function block(color: ColorRepresentation, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): BufferGeometry {
  return paint(new BoxGeometry(x1 - x0, y1 - y0, z1 - z0), color, { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: (z0 + z1) / 2 })
}
