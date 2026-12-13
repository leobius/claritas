import { BoxGeometry, BufferGeometry, ConeGeometry, CylinderGeometry, IcosahedronGeometry, Shape, ShapeGeometry, Vector2, Vector3 } from 'three'
import { block, mosaic, moved, paint, pointedArch } from './geometryKit'
import { APSE_CENTER_Z, APSE_RADIUS, CHANCEL_Z, GLASS_PALE, GLASS_WARM, GOLD, lancet, lancetFrame, sunShaft, type ChurchParts } from './gothicParts'

export const PLATFORM = 0.36

const HALF = 2.3
const TOP = 7
const BACK = APSE_CENTER_Z + APSE_RADIUS + 0.3
const MARBLE = '#f3ece0'
const MARBLE_DARK = '#e2d4bb'
const STONE = '#efe5d3'
const CLOTH = '#fdfbf5'
const BRASS = '#c99a3c'
const WAX = '#fbf6ea'
const WOOD = '#5d3b22'
const SKIN = '#ead6bb'

interface Piece {
  readonly solid: BufferGeometry[]
  readonly glow: BufferGeometry[]
  readonly flames: Vector3[]
}

function steps(): BufferGeometry[] {
  const out: BufferGeometry[] = []
  for (let i = 0; i < 3; i++) {
    const front = CHANCEL_Z - 0.55 + i * 0.35
    out.push(block(i % 2 === 0 ? MARBLE : MARBLE_DARK, -HALF, HALF, i * 0.12, (i + 1) * 0.12, front, BACK))
  }
  out.push(block('#a8453b', -0.7, 0.7, PLATFORM, PLATFORM + 0.02, CHANCEL_Z + 0.2, 2.9))
  return out
}

function candle(x: number, y: number, z: number, height: number): Piece {
  const solid = [
    paint(new CylinderGeometry(0.045, 0.065, 0.05, 6), BRASS, { x, y: y + 0.025, z }),
    paint(new CylinderGeometry(0.013, 0.018, 0.09, 5), BRASS, { x, y: y + 0.095, z }),
    paint(new CylinderGeometry(0.042, 0.022, 0.025, 6), BRASS, { x, y: y + 0.15, z }),
    paint(new CylinderGeometry(0.022, 0.024, height, 6), WAX, { x, y: y + 0.16 + height / 2, z }),
  ]
  return { solid, glow: [], flames: [new Vector3(x, y + 0.165 + height, z)] }
}

function altar(): Piece {
  const z0 = 2.95
  const z1 = 3.65
  const top = PLATFORM + 0.92
  const solid = [
    block(MARBLE, -0.95, 0.95, PLATFORM, top, z0, z1),
    block(MARBLE_DARK, -1.0, 1.0, PLATFORM, PLATFORM + 0.08, z0 - 0.05, z1 + 0.05),
    block(MARBLE, -1.03, 1.03, top, top + 0.06, z0 - 0.07, z1 + 0.07),
    block(CLOTH, -1.1, 1.1, top + 0.06, top + 0.075, z0 - 0.09, z1 + 0.09),
    block(CLOTH, -1.11, -1.09, top - 0.32, top + 0.075, z0 - 0.09, z1 + 0.09),
    block(CLOTH, 1.09, 1.11, top - 0.32, top + 0.075, z0 - 0.09, z1 + 0.09),
    block(CLOTH, -0.86, 0.86, PLATFORM + 0.1, top - 0.02, z0 - 0.02, z0),
    block(GOLD, -0.86, 0.86, top - 0.12, top - 0.08, z0 - 0.03, z0),
    block(GOLD, -0.86, 0.86, PLATFORM + 0.14, PLATFORM + 0.18, z0 - 0.03, z0),
    block(GOLD, -0.035, 0.035, PLATFORM + 0.3, top - 0.2, z0 - 0.035, z0),
    block(GOLD, -0.16, 0.16, top - 0.42, top - 0.35, z0 - 0.035, z0),
  ]
  const pieces = [candle(-0.82, top + 0.075, 3.5, 0.3), candle(0.82, top + 0.075, 3.5, 0.3)]
  return { solid: [...solid, ...pieces.flatMap((p) => p.solid)], glow: [], flames: pieces.flatMap((p) => p.flames) }
}

function tabernacle(): Piece {
  const base = PLATFORM + 1.1
  const z0 = 4.0
  const solid = [
    block(STONE, -1.6, 1.6, PLATFORM, base, z0, 4.5),
    block(GOLD, -1.6, 1.6, base - 0.05, base, z0 - 0.02, 4.5),
    block(MARBLE, -1.45, 1.45, base, base + 0.12, z0, 4.45),
    block(GOLD, -0.27, 0.27, base, base + 0.62, z0 - 0.06, 4.35),
    block('#f2d47e', -0.16, 0.16, base + 0.1, base + 0.5, z0 - 0.075, z0 - 0.06),
    block('#b8892c', -0.012, 0.012, base + 0.18, base + 0.42, z0 - 0.085, z0 - 0.075),
    block('#b8892c', -0.07, 0.07, base + 0.33, base + 0.355, z0 - 0.085, z0 - 0.075),
    block(GOLD, -0.31, 0.31, base + 0.62, base + 0.67, z0 - 0.09, 4.39),
    paint(new ConeGeometry(0.4, 0.32, 4), GOLD, { y: base + 0.83, z: 4.15, ry: Math.PI / 4 }),
    block(GOLD, -0.015, 0.015, base + 0.95, base + 1.2, 4.13, 4.17),
    block(GOLD, -0.07, 0.07, base + 1.1, base + 1.13, 4.13, 4.17),
  ]
  const niche = [new Vector2(-0.62, base), ...pointedArch(0.62, base + 0.85, base + 1.75, 6), new Vector2(0.62, base), new Vector2(0.52, base), ...[...pointedArch(0.52, base + 0.85, base + 1.6, 6)].reverse(), new Vector2(-0.52, base)]
  solid.push(paint(new ShapeGeometry(new Shape(niche)), GOLD, { z: 4.44 }))
  for (const side of [-1, 1]) solid.push(paint(new ConeGeometry(0.06, 0.4, 4), GOLD, { x: side * 0.62, y: base + 1.05, z: 4.42 }))
  const pieces = [-1, 1].flatMap((side) => [0.6, 0.9, 1.2].map((x, i) => candle(side * x, base + 0.12, 4.2, 0.24 + i * 0.07)))
  return { solid: [...solid, ...pieces.flatMap((p) => p.solid)], glow: [], flames: pieces.flatMap((p) => p.flames) }
}

function limb(from: Vector2, to: Vector2, thickness: number, z: number): BufferGeometry {
  const length = from.distanceTo(to)
  const angle = Math.atan2(to.y - from.y, to.x - from.x)
  return paint(new BoxGeometry(length, thickness, thickness * 0.8), SKIN, { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2, z, rz: angle })
}

function crucifix(): BufferGeometry[] {
  const z = 5.0
  const arm = 3.95
  const front = z - 0.07
  const v = (x: number, y: number) => new Vector2(x, y)
  return [
    block(WOOD, -0.07, 0.07, arm - 1.75, arm + 0.55, z - 0.05, z + 0.05),
    block(WOOD, -0.68, 0.68, arm - 0.07, arm + 0.07, z - 0.05, z + 0.05),
    block(CLOTH, -0.13, 0.13, arm + 0.3, arm + 0.42, z - 0.07, z - 0.05),
    paint(new BoxGeometry(0.2, 0.42, 0.11), SKIN, { y: arm - 0.38, z: front, sx: 1, sy: 1 }),
    paint(new IcosahedronGeometry(0.075, 0), SKIN, { x: 0.03, y: arm + 0.0, z: front - 0.02, rz: -0.3 }),
    block('#5a3a24', -0.05, 0.11, arm - 0.02, arm + 0.08, front - 0.06, front + 0.02),
    limb(v(-0.09, arm - 0.2), v(-0.6, arm + 0.02), 0.055, front),
    limb(v(0.09, arm - 0.2), v(0.6, arm + 0.02), 0.055, front),
    block(CLOTH, -0.11, 0.11, arm - 0.68, arm - 0.56, front - 0.07, front + 0.05),
    limb(v(-0.05, arm - 0.62), v(-0.01, arm - 1.35), 0.07, front),
    limb(v(0.05, arm - 0.62), v(0.01, arm - 1.35), 0.07, front),
    paint(new CylinderGeometry(0.006, 0.006, TOP - arm, 3), BRASS, { x: -0.5, y: (TOP + arm) / 2, z }),
    paint(new CylinderGeometry(0.006, 0.006, TOP - arm, 3), BRASS, { x: 0.5, y: (TOP + arm) / 2, z }),
  ]
}

export const LAMP_POSITION = new Vector3(0.95, 2.05, 3.85)

function sanctuaryLamp(): Piece {
  const { x, y, z } = LAMP_POSITION
  return {
    solid: [
      paint(new ConeGeometry(0.1, 0.14, 6), BRASS, { x, y: y - 0.1, z, rx: Math.PI }),
      paint(new CylinderGeometry(0.075, 0.06, 0.03, 6), BRASS, { x, y: y + 0.08, z }),
      paint(new CylinderGeometry(0.005, 0.005, TOP - y, 3), BRASS, { x, y: (TOP + y) / 2, z }),
    ],
    glow: [paint(new CylinderGeometry(0.06, 0.05, 0.14, 6), '#e2372b', { x, y, z })],
    flames: [],
  }
}

function flowers(x: number): BufferGeometry[] {
  return [
    paint(new CylinderGeometry(0.12, 0.08, 0.3, 6), BRASS, { x, y: PLATFORM + 0.15, z: 3.3 }),
    mosaic(new IcosahedronGeometry(0.26, 0), ['#ffffff', '#f7f1e3', '#6f9a5c', '#ffffff', '#f3e4b5'], { x, y: PLATFORM + 0.5, z: 3.3, sy: 1.2 }, Math.round(x * 10) + 50),
  ]
}

function ambo(): BufferGeometry[] {
  const x = -1.75
  const z = 2.75
  return [
    block(MARBLE, x - 0.3, x + 0.3, PLATFORM, PLATFORM + 1.0, z - 0.22, z + 0.22),
    paint(new BoxGeometry(0.7, 0.05, 0.52), MARBLE_DARK, { x, y: PLATFORM + 1.05, z, rx: -0.35 }),
    block(GOLD, x - 0.02, x + 0.02, PLATFORM + 0.3, PLATFORM + 0.8, z - 0.235, z - 0.22),
    block(GOLD, x - 0.12, x + 0.12, PLATFORM + 0.62, PLATFORM + 0.66, z - 0.235, z - 0.22),
  ]
}

function apse(): ChurchParts {
  const solid: BufferGeometry[] = []
  const glow: BufferGeometry[] = []
  const light: BufferGeometry[] = []
  for (const side of [-1, 1]) solid.push(block(STONE, side * HALF - 0.12, side * HALF + 0.12, 0, TOP, CHANCEL_Z + 0.4, APSE_CENTER_Z))
  for (let k = 0; k < 5; k++) {
    const a0 = (k * Math.PI) / 5
    const a1 = ((k + 1) * Math.PI) / 5
    const p0 = new Vector2(HALF * Math.cos(a0), APSE_CENTER_Z + APSE_RADIUS * Math.sin(a0))
    const p1 = new Vector2(HALF * Math.cos(a1), APSE_CENTER_Z + APSE_RADIUS * Math.sin(a1))
    const mid = p0.clone().add(p1).multiplyScalar(0.5)
    const inward = new Vector2(0, APSE_CENTER_Z).sub(mid).normalize()
    const ry = Math.atan2(inward.x, inward.y)
    solid.push(paint(new BoxGeometry(p0.distanceTo(p1) + 0.2, TOP, 0.25), STONE, { x: mid.x, y: TOP / 2, z: mid.y, ry }))
    const place = { x: mid.x + inward.x * 0.14, z: mid.y + inward.y * 0.14, ry }
    solid.push(moved(lancetFrame(0.3, 1.9, 4.4, 5.35), place))
    lancet(0.3, 1.9, 4.4, 5.35, k === 2 ? GLASS_PALE : GLASS_WARM, 90 + k * 13).forEach((g) => glow.push(moved(g, place)))
    if (k === 1 || k === 3) light.push(...sunShaft(new Vector3(mid.x * 0.9, 3.6, mid.y - 0.1), new Vector3(mid.x * 0.25, PLATFORM, 3.0), 0.55, 0.14))
  }
  solid.push(block(STONE, -HALF - 0.2, HALF + 0.2, TOP, TOP + 0.2, CHANCEL_Z, BACK))
  return { solid, glow, light, flames: [] }
}

export function buildSanctuary(): ChurchParts {
  const pieces = [altar(), tabernacle(), sanctuaryLamp()]
  const shell = apse()
  return {
    solid: [...steps(), ...shell.solid, ...pieces.flatMap((p) => p.solid), ...crucifix(), ...flowers(-1.35), ...flowers(1.35), ...ambo()],
    glow: [...shell.glow, ...pieces.flatMap((p) => p.glow)],
    light: shell.light,
    flames: pieces.flatMap((p) => p.flames),
  }
}
