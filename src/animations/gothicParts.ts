import { BufferGeometry, CircleGeometry, Color, PlaneGeometry, Shape, ShapeGeometry, Vector2, Vector3, type ColorRepresentation } from 'three'
import { fadeUp, mosaic, paint, pointedArch, prism, radial } from './geometryKit'

export interface ChurchParts {
  readonly solid: BufferGeometry[]
  readonly glow: BufferGeometry[]
  readonly light: BufferGeometry[]
  readonly flames: Vector3[]
}

export const WALL_X = 4.4
export const COLUMN_X = 2.5
export const CHANCEL_Z = 2
export const APSE_CENTER_Z = 4.3
export const APSE_RADIUS = 2.3

export const GOLD = '#d3ab4f'
export const LEAD = '#8d7b63'
const SUN = new Color('#fff0cf')

export const GLASS_WARM = ['#ecc062', '#d9705a', '#6f97d4', '#f3d98e', '#9b7cc4', '#7fb08f', '#f8ecc6', '#f3d98e']
export const GLASS_PALE = ['#f7e7b0', '#f3d37a', '#fff6dc', '#e9c46a', '#cfe0f2', '#f6e7b8']

// Afastamentos da parede: superfícies a menos de 2 ou 3 cm uma da outra disputam a
// profundidade nas GPUs de celular (z-fighting) e a moldura "treme".
const FRAME_OFFSET = 0.03
const GLASS_OFFSET = 0.05

export function lancet(halfWidth: number, bottom: number, spring: number, apex: number, palette: readonly ColorRepresentation[], seed: number): BufferGeometry[] {
  const rows = Math.max(2, Math.round((spring - bottom) / 0.35))
  const body = new PlaneGeometry(halfWidth * 2, spring - bottom, 2, rows)
  const head = new ShapeGeometry(new Shape(pointedArch(halfWidth, spring, apex, 4)))
  return [mosaic(body, palette, { y: (spring + bottom) / 2, z: GLASS_OFFSET }, seed), mosaic(head, palette, { z: GLASS_OFFSET }, seed + 7)]
}

export function lancetFrame(halfWidth: number, bottom: number, spring: number, apex: number, color: ColorRepresentation = LEAD): BufferGeometry {
  const rim = 0.07
  const outline = [new Vector2(-halfWidth - rim, bottom - rim), ...pointedArch(halfWidth + rim, spring, apex + rim * 1.6, 5), new Vector2(halfWidth + rim, bottom - rim)]
  return paint(new ShapeGeometry(new Shape(outline)), color, { z: FRAME_OFFSET })
}

export function sunShaft(top: Vector3, bottom: Vector3, width = 0.75, strength = 0.2): BufferGeometry[] {
  const beam = paint(prism(top, bottom, width, 0.22, new Vector3(0, 0, 1)), SUN.clone().multiplyScalar(strength), {}, fadeUp)
  const pool = paint(new CircleGeometry(0.7, 12), SUN.clone().multiplyScalar(strength * 1.2), { x: bottom.x, y: bottom.y + 0.04, z: bottom.z, rx: -Math.PI / 2, sx: 1.6 }, radial)
  return [beam, pool]
}

