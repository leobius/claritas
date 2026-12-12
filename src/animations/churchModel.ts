import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, ExtrudeGeometry, PlaneGeometry, Shape, ShapeGeometry, Vector2, Vector3 } from 'three'
import { block, faces, moved, paint, pointedArch } from './geometryKit'
import { CHANCEL_Z, COLUMN_X, GLASS_PALE, GLASS_WARM, GOLD, LEAD, WALL_X, lancet, lancetFrame, sunShaft, type ChurchParts } from './gothicParts'
import { buildSanctuary } from './sanctuaryModel'


const BACK_Z = -9.5
const NAVE_TOP = 6.6
const AISLE_TOP = 4.2
const SPRING = 2.76
const COLUMN_ZS = [-8, -6, -4, -2, 0]
const BAY_ZS = [-7, -5, -3, -1, 1]
const TILE = 0.75
const PEW_ZS = [-9.0, -8.05, -7.1, -6.15, -5.2, -4.25, -3.3, -2.35]
const WOOD = '#9a6a41'
const WOOD_DARK = '#7a5032'

const STONE = '#efe5d3'
const STONE_LIGHT = '#f6efe2'
const STONE_WARM = '#e4d3b4'

function floor(): BufferGeometry[] {
  const width = WALL_X * 2
  const depth = CHANCEL_Z - BACK_Z
  const tiles = new PlaneGeometry(width, depth, Math.round(width / TILE), Math.round(depth / TILE))
  const light = new Color('#f1e8d8')
  const dark = new Color('#d9c9ad')
  const checker = faces(
    tiles,
    (c) => ((Math.floor((c.x + WALL_X) / TILE) + Math.floor((c.y + depth / 2) / TILE)) % 2 === 0 ? light : dark),
    { rx: -Math.PI / 2, z: (CHANCEL_Z + BACK_Z) / 2 },
  )
  return [
    checker,
    block('#a8453b', -0.55, 0.55, 0, 0.012, BACK_Z, 1.5),
    block(GOLD, -0.6, -0.55, 0, 0.012, BACK_Z, 1.5),
    block(GOLD, 0.55, 0.6, 0, 0.012, BACK_Z, 1.5),
  ]
}

function column(x: number, z: number): BufferGeometry[] {
  return [
    block(STONE_WARM, x - 0.27, x + 0.27, 0, 0.22, z - 0.27, z + 0.27),
    paint(new CylinderGeometry(0.17, 0.2, 2.36, 8), STONE_LIGHT, { x, y: 0.22 + 1.18, z }),
    paint(new CylinderGeometry(0.3, 0.18, 0.2, 8), STONE_WARM, { x, y: 2.68, z }),
    block(STONE_WARM, x - 0.3, x + 0.3, 2.68, SPRING, z - 0.3, z + 0.3),
  ]
}

function arcadeBay(x: number, z: number): BufferGeometry {
  const outline = [new Vector2(-1, SPRING), ...pointedArch(0.84, SPRING, 4.05, 6), new Vector2(1, SPRING), new Vector2(1, NAVE_TOP), new Vector2(-1, NAVE_TOP)]
  const extruded = new ExtrudeGeometry(new Shape(outline), { depth: 0.36, bevelEnabled: false })
  return paint(extruded, STONE, { x: x - 0.18, z, ry: Math.PI / 2 })
}

function sideWall(side: number, sunny: boolean): ChurchParts {
  const x = side * WALL_X
  const solid = [
    block(STONE, x - 0.1, x + 0.1, 0, AISLE_TOP, BACK_Z, CHANCEL_Z),
    block(STONE_LIGHT, Math.min(x, side * COLUMN_X), Math.max(x, side * COLUMN_X), AISLE_TOP, AISLE_TOP + 0.15, BACK_Z, CHANCEL_Z),
  ]
  const glow: BufferGeometry[] = []
  const light: BufferGeometry[] = []
  BAY_ZS.forEach((z, i) => {
    const place = { x: x - side * 0.11, z, ry: -side * Math.PI / 2 }
    const frame = lancetFrame(0.36, 1.1, 3.1, 3.85)
    solid.push(paint(frame, LEAD, place))
    lancet(0.36, 1.1, 3.1, 3.85, GLASS_WARM, 11 + i * 5).forEach((g) => glow.push(moved(g, place)))
    if (sunny) light.push(...sunShaft(new Vector3(x - side * 0.15, 2.5, z), new Vector3(side * 0.6, 0, z + 1.3), 0.55, 0.085))
  })
  return { solid, glow, light, flames: [] }
}

function pew(side: number, z: number): BufferGeometry[] {
  const inner = side * 0.72
  const outer = side * 2.15
  const [x0, x1] = side < 0 ? [outer, inner] : [inner, outer]
  return [
    block(WOOD, x0, x1, 0.4, 0.46, z - 0.2, z + 0.2),
    paint(new BoxGeometry(x1 - x0, 0.48, 0.05), WOOD_DARK, { x: (x0 + x1) / 2, y: 0.72, z: z - 0.23, rx: -0.12 }),
    block(WOOD_DARK, x0, x1, 0.1, 0.16, z + 0.44, z + 0.56),
    block(WOOD_DARK, inner - side * 0.03, inner + side * 0.03, 0, 0.98, z - 0.3, z + 0.25),
    block(WOOD_DARK, outer - side * 0.03, outer + side * 0.03, 0, 0.98, z - 0.3, z + 0.25),
  ]
}

function nave(): ChurchParts {
  const solid: BufferGeometry[] = [...floor()]
  const glow: BufferGeometry[] = []
  for (const side of [-1, 1]) {
    PEW_ZS.forEach((z) => solid.push(...pew(side, z)))
    COLUMN_ZS.forEach((z) => solid.push(...column(side * COLUMN_X, z)))
    COLUMN_ZS.forEach((z) => solid.push(arcadeBay(side * COLUMN_X, z + 1)))
    BAY_ZS.forEach((z, i) => {
      const place = { x: side * (COLUMN_X - 0.19), y: 0, z, ry: -side * Math.PI / 2 }
      solid.push(paint(lancetFrame(0.22, 4.65, 5.6, 6.15), LEAD, place))
      lancet(0.22, 4.65, 5.6, 6.15, GLASS_PALE, 40 + i * 3 + side).forEach((g) => glow.push(moved(g, place)))
    })
  }
  solid.push(block(STONE, -WALL_X, WALL_X, 0, NAVE_TOP + 0.2, BACK_Z - 0.2, BACK_Z))
  solid.push(block(STONE_LIGHT, -COLUMN_X, COLUMN_X, NAVE_TOP, NAVE_TOP + 0.2, BACK_Z, CHANCEL_Z))
  return { solid, glow, light: [], flames: [] }
}

function chancelArch(): BufferGeometry[] {
  const opening = pointedArch(2.3, 3.4, 5.6, 8)
  const outline = [new Vector2(-WALL_X, 0), new Vector2(-2.3, 0), ...opening, new Vector2(2.3, 0), new Vector2(WALL_X, 0), new Vector2(WALL_X, NAVE_TOP + 0.4), new Vector2(-WALL_X, NAVE_TOP + 0.4)]
  const wall = paint(new ExtrudeGeometry(new Shape(outline), { depth: 0.45, bevelEnabled: false }), STONE, { z: CHANCEL_Z })
  const outer = pointedArch(2.48, 3.4, 5.82, 8)
  const ring = [new Vector2(-2.48, 0), ...outer, new Vector2(2.48, 0), new Vector2(2.3, 0), ...[...opening].reverse(), new Vector2(-2.3, 0)]
  const trim = paint(new ExtrudeGeometry(new Shape(ring), { depth: 0.55, bevelEnabled: false }), STONE_WARM, { z: CHANCEL_Z - 0.05 })
  const gold = [new Vector2(-2.5, 3.32), ...pointedArch(2.5, 3.4, 5.86, 8), new Vector2(2.5, 3.32), ...[...pointedArch(2.44, 3.4, 5.78, 8)].reverse()]
  const band = paint(new ShapeGeometry(new Shape(gold)), GOLD, { z: CHANCEL_Z - 0.06 })
  return [wall, trim, band]
}

export function buildChurch(): ChurchParts {
  const parts = [nave(), sideWall(-1, false), sideWall(1, true), { solid: chancelArch(), glow: [], light: [], flames: [] }, buildSanctuary()]
  return {
    solid: parts.flatMap((p) => p.solid),
    glow: parts.flatMap((p) => p.glow),
    light: parts.flatMap((p) => p.light),
    flames: parts.flatMap((p) => p.flames),
  }
}
