import type { BufferGeometry } from 'three'
import { block } from './geometryKit'

const WOOD = '#7a5032'
const WOOD_LIGHT = '#9a6a41'
const GRILLE = '#c9a46a'
const CUSHION = '#8c2f2a'

export const CONFESSIONAL = {
  priest: { x: 1.9, z: -0.9 },
  penitent: { x: 0.92, z: -0.9 },
  screenX: 1.4,
  kneelerTop: 0.16,
  seatTop: 0.45,
} as const

export function buildConfessional(): BufferGeometry[] {
  const { priest, screenX, kneelerTop, seatTop } = CONFESSIONAL
  const z0 = priest.z - 0.35
  const z1 = priest.z + 0.35
  const parts: BufferGeometry[] = [
    block(WOOD_LIGHT, priest.x - 0.05, priest.x + 0.32, seatTop - 0.05, seatTop, z0 + 0.08, z1 - 0.08),
    block(WOOD, priest.x + 0.28, priest.x + 0.33, seatTop, seatTop + 0.6, z0 + 0.08, z1 - 0.08),
    block(WOOD, screenX - 0.02, screenX + 0.02, 0, 1.75, z0 - 0.05, z0 + 0.03),
    block(WOOD, screenX - 0.02, screenX + 0.02, 0, 1.75, z1 - 0.03, z1 + 0.05),
    block(WOOD, screenX - 0.02, screenX + 0.02, 0, 0.95, z0, z1),
    block(WOOD, screenX - 0.02, screenX + 0.02, 1.5, 1.75, z0, z1),
    block(GRILLE, screenX - 0.008, screenX + 0.008, 0.95, 1.5, z0, z1),
    block(WOOD, screenX - 0.14, screenX - 0.02, 0.9, 0.95, z0 + 0.1, z1 - 0.1),
    block(WOOD, 0.83, 1.07, 0, kneelerTop - 0.03, z0 + 0.05, z1 - 0.05),
    block(CUSHION, 0.84, 1.06, kneelerTop - 0.03, kneelerTop, z0 + 0.07, z1 - 0.07),
  ]
  for (let i = 1; i < 6; i++) {
    const y = 0.95 + (0.55 * i) / 6
    parts.push(block(WOOD, screenX - 0.012, screenX + 0.012, y - 0.008, y + 0.008, z0, z1))
  }
  for (let i = 1; i < 6; i++) {
    const z = z0 + (0.7 * i) / 6
    parts.push(block(WOOD, screenX - 0.012, screenX + 0.012, 0.95, 1.5, z - 0.008, z + 0.008))
  }
  return parts
}
