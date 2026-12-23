import { ring, wire } from './parametric'
import { around, type Piece } from './pieces'
import { above, blend, ellipsoid, intersect, limb, subtract, union, type Point3, type Sdf } from './sdf'
import { B, type Rig } from '../skeleton'

export interface HeadStyle {
  readonly skin: string
  readonly hair: string
  readonly lips: string
  readonly jaw: number
  readonly longHair?: boolean
  readonly cropped?: boolean
  readonly veil?: string
  readonly glasses?: boolean
}

const EYE = '#2b211b'
const LENS_EDGE = '#c3c8cc'
const TEMPLES = '#26262c'
const LENS = { apart: 0.0325, height: 0.1185, front: 0.107, halfWidth: 0.0225, halfHeight: 0.0145, roundness: 0.62 } as const
const HEAD_SKIN = { bones: [B.Head] } as const
const BOTH = [1, -1] as const
const VEIL_HEM = -0.17

export function headPieces(rig: Rig, style: HeadStyle): readonly Piece[] {
  const h = (x: number, y: number, z: number): Point3 => rig.at(B.Head, x, y, z)
  const s = (y: number): Point3 => rig.at(B.Spine, 0, y, 0)

  const skull = blend(
    0.045,
    ellipsoid(h(0, 0.135, -0.008), [0.08, 0.098, 0.096]),
    ellipsoid(h(0, 0.07, 0.022), [0.056 * style.jaw, 0.066, 0.066]),
    ellipsoid(h(0, 0.028, 0.05), [0.026 * style.jaw, 0.02, 0.024]),
  )
  const nostrils = BOTH.map((side) => ellipsoid(h(side * 0.0095, 0.088, 0.093), [0.0075, 0.0065, 0.0085]))
  const nose = blend(0.012, limb(h(0, 0.125, 0.083), h(0, 0.091, 0.103), 0.0065, 0.0105), ...nostrils)
  const ears = union(...BOTH.map((side) => ellipsoid(h(side * 0.084, 0.112, -0.002), [0.012, 0.029, 0.018])))
  const sockets = BOTH.map((side) => ellipsoid(h(side * 0.032, 0.122, 0.099), [0.02, 0.011, 0.014]))
  const face = subtract(0.014, blend(0.016, skull, nose), ...sockets)
  const head = blend(0.03, blend(0.01, face, ears), limb(s(0.43), h(0, 0.07, -0.012), 0.05 * style.jaw, 0.047 * style.jaw))

  const onFace = (x: number, y: number, sink: number): Point3 => {
    const [wx, wy, wz] = h(x, y, 0.16)
    let z = wz
    while (head(wx, wy, z) > 0 && z > wz - 0.2) z -= 0.0005
    return [wx, wy, z - sink]
  }
  const eyes = union(...BOTH.map((side) => ellipsoid(onFace(side * 0.031, 0.12, 0.0025), [0.0092, 0.0084, 0.0055])))
  const browPoints = BOTH.map((side) => [onFace(side * 0.017, 0.145, 0.001), onFace(side * 0.032, 0.148, 0.001), onFace(side * 0.047, 0.143, 0.001)] as const)
  const brows = union(...browPoints.map(([a, b, c]) => blend(0.004, limb(a, b, 0.0033, 0.0035), limb(b, c, 0.0035, 0.0024))))
  const lips = [onFace(-0.019, 0.0604, 0.0014), onFace(0, 0.0568, 0.0008), onFace(0.019, 0.0604, 0.0014)] as const
  const mouth = blend(0.004, limb(lips[0], lips[1], 0.003, 0.0042), limb(lips[1], lips[2], 0.0042, 0.003))

  const pieces: Piece[] = [
    { shape: head, ...around([s(0.43), h(0, 0.22, 0)], 0.12), step: 0.0095, color: style.skin, skin: { bones: [B.Spine, B.Head] }, keep: 0.45 },
    { shape: style.cropped ? croppedHair(h) : hairShape(h, style), ...around([h(0, style.longHair ? -0.14 : 0.04, 0), h(0, 0.24, 0)], 0.13), step: style.cropped ? 0.0065 : 0.0095, color: style.hair, skin: HEAD_SKIN, keep: 0.45 },
    { shape: eyes, ...around([onFace(0.031, 0.12, 0), onFace(-0.031, 0.12, 0)], 0.014), step: 0.0042, color: EYE, skin: HEAD_SKIN },
    { shape: brows, ...around(browPoints.flat(), 0.009), step: 0.0036, color: style.hair, skin: HEAD_SKIN, keep: 0.5 },
    { shape: mouth, ...around(lips, 0.009), step: 0.0036, color: style.lips, skin: HEAD_SKIN, keep: 0.5 },
  ]
  if (style.veil) pieces.push(veilPiece(h, style.veil))
  if (style.glasses) pieces.push(...glassesPieces(h))
  return pieces
}

type HeadPoint = (x: number, y: number, z: number) => Point3

function hairShape(h: HeadPoint, style: HeadStyle): Sdf {
  const origin = h(0, 0.14, 0)
  const cap = ellipsoid(h(0, 0.146, -0.014), [0.0895, 0.102, 0.104])
  const fall = style.longHair ? blend(0.05, cap, ellipsoid(h(0, 0.03, -0.058), [0.082, 0.15, 0.052])) : cap
  const strands: Sdf = (x, y, z) => fall(x, y, z) + 0.0022 * Math.sin(x * 190 + Math.sin(z * 40) * 1.4)
  const hairline: Sdf = (x, y, z) => {
    const up = y - origin[1]
    const front = z - origin[2]
    const line = -(up * 0.72 - front * 0.69) + 0.01 * Math.cos(x * 60)
    return style.longHair ? Math.min(line, Math.max(front + 0.028, -0.32 - up)) : Math.max(line, -0.13 - up)
  }
  const ears = style.longHair ? [] : BOTH.map((side) => ellipsoid(h(side * 0.086, 0.104, 0.006), [0.03, 0.038, 0.026]))
  return subtract(0.008, intersect(0.012, strands, hairline), ...ears)
}

function croppedHair(h: HeadPoint): Sdf {
  const origin = h(0, 0.14, 0)
  const cap = ellipsoid(h(0, 0.137, -0.01), [0.0842, 0.1015, 0.0995])
  const hairline: Sdf = (x, y, z) => {
    const up = y - origin[1]
    const front = z - origin[2]
    const recession = 0.009 * Math.cos(x * 58)
    return Math.max(-(up * 0.74 - front * 0.67) - recession, -0.115 - up)
  }
  const ears = BOTH.map((side) => ellipsoid(h(side * 0.086, 0.106, 0.004), [0.03, 0.036, 0.024]))
  return subtract(0.004, intersect(0.004, cap, hairline), ...ears)
}

function veilPiece(h: HeadPoint, color: string): Piece {
  const origin = h(0, 0.14, 0)
  const crown = ellipsoid(h(0, 0.142, -0.016), [0.103, 0.114, 0.116])
  const drape = ellipsoid(h(0, -0.02, -0.075), [0.135, 0.22, 0.06])
  const cloth: Sdf = (x, y, z) => {
    const down = Math.max(0, origin[1] - y)
    return blend(0.07, crown, drape)(x, y, z) + 0.0032 * Math.min(1, down * 5) * Math.cos((x / (1 + down)) * 95)
  }
  const opening: Sdf = (x, y, z) => {
    const up = y - origin[1]
    const front = z - origin[2]
    return Math.min(-(up * 0.86 - front * 0.5) + 0.028 - Math.abs(x) * 0.12, front + 0.004 + Math.max(0, -up) * 0.22)
  }
  const hem = above(h(0, VEIL_HEM, 0)[1])
  return {
    shape: intersect(0.01, cloth, opening, hem),
    ...around([h(0, -0.24, -0.06), h(0, 0.26, 0)], 0.15),
    step: 0.0125,
    color,
    skin: { bones: [B.Head, B.Spine], softness: 6e-3 },
    keep: 0.6,
  }
}

function glassesPieces(h: HeadPoint): readonly Piece[] {
  const { apart, height, front, halfWidth, halfHeight, roundness } = LENS
  const inner = apart - halfWidth
  const outer = apart + halfWidth
  const lenses = BOTH.map((side): Piece => ({ surface: ring(h(side * apart, height, front), halfWidth, halfHeight, 0.0009, roundness), color: LENS_EDGE, skin: HEAD_SKIN }))
  const bridge = [h(-inner - 0.002, height + 0.004, front), h(-0.004, height + 0.008, front + 0.003), h(0.004, height + 0.008, front + 0.003), h(inner + 0.002, height + 0.004, front)]
  const temples = BOTH.map((side) => [h(side * (outer - 0.005), height + 0.006, front), h(side * (outer + 0.004), height + 0.007, front - 0.004), h(side * 0.0885, 0.1245, 0.006)])
  return [...lenses, ...[bridge, ...temples].map((points): Piece => ({ surface: wire(points, 0.0017), color: TEMPLES, skin: HEAD_SKIN }))]
}
