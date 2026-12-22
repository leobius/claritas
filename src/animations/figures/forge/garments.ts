import { FOREARM, SHIN, THIGH, UPPER_ARM } from '../../body'
import { around, type Piece } from './pieces'
import { above, below, blend, ellipsoid, intersect, limb, union, type Point3, type Sdf } from './sdf'
import { B, SIDES, type Rig, type SideBones } from '../skeleton'

export const ARM_BONES = [B.Root, B.Spine, B.ShoulderL, B.ElbowL, B.ShoulderR, B.ElbowR] as const
export const LEG_BONES = [B.Root, B.HipL, B.KneeL, B.HipR, B.KneeR] as const
const WRIST_GAP = 0.012

export function spinePoint(rig: Rig): (y: number, x?: number, z?: number) => Point3 {
  return (y, x = 0, z = 0) => rig.at(B.Spine, x, y, z)
}

export interface TorsoFit {
  readonly shoulder: number
  readonly chest: number
  readonly waist: number
  readonly hip: number
  readonly bust?: number
}

export function torso(rig: Rig, fit: TorsoFit): Sdf {
  const s = spinePoint(rig)
  const body = blend(
    0.09,
    ellipsoid(s(0.02), [0.142 * fit.hip, 0.1, 0.103 * fit.hip]),
    ellipsoid(s(0.17), [0.138 * fit.waist, 0.15, 0.098 * fit.waist]),
    ellipsoid(s(0.31, 0, 0.006), [0.163 * fit.chest, 0.14, 0.108 * fit.chest]),
    limb(s(0.415, -0.12 * fit.shoulder, -0.008), s(0.415, 0.12 * fit.shoulder, -0.008), 0.052, 0.052),
    limb(s(0.42), s(0.485), 0.07, 0.056),
  )
  const bust = fit.bust
  return bust ? blend(0.05, body, ...[1, -1].map((side) => ellipsoid(s(0.3, side * 0.062, 0.07), [0.056 * bust, 0.055 * bust, 0.05 * bust]))) : body
}

export interface SleeveFit {
  readonly shoulder: number
  readonly elbow: number
  readonly wrist: number
}

export function sleeve(rig: Rig, side: SideBones, fit: SleeveFit): Sdf {
  return blend(
    0.03,
    limb(rig.at(side.shoulder), rig.at(side.shoulder, 0, -UPPER_ARM), fit.shoulder, fit.elbow),
    limb(rig.at(side.elbow), rig.at(side.elbow, 0, -FOREARM + WRIST_GAP + fit.wrist * 0.6), fit.elbow, fit.wrist),
  )
}

export function topBounds(rig: Rig, pad = 0.14) {
  const s = spinePoint(rig)
  return around([s(-0.02), s(0.5), rig.at(B.HandL), rig.at(B.HandR)], pad)
}

export function shirt(rig: Rig, fit: TorsoFit, arms: SleeveFit, hem: number, neck: number): Sdf {
  const s = spinePoint(rig)
  const body = intersect(0.01, torso(rig, fit), above(s(hem)[1]))
  const cloth = blend(0.045, body, ...SIDES.map((side) => sleeve(rig, side, arms)))
  return intersect(0.01, cloth, below(s(neck)[1], 0.35))
}

export function cuffPieces(rig: Rig, color: string, radius: number): readonly Piece[] {
  return SIDES.map((side): Piece => {
    const from = rig.at(side.elbow, 0, -FOREARM + 0.032)
    const to = rig.at(side.elbow, 0, -FOREARM + 0.012)
    return { shape: limb(from, to, radius, radius * 0.97), ...around([from, to], radius + 0.02), step: 0.011, color, skin: { bones: [side.elbow] } }
  })
}

export function collarPiece(rig: Rig, color: string, top = 0.527, tilt = 0.45): Piece {
  const s = spinePoint(rig)
  const band = limb(s(0.47), s(0.54), 0.064, 0.056)
  return {
    shape: intersect(0.006, band, below(s(top)[1], tilt), above(s(0.45)[1])),
    ...around([s(0.47), s(0.54)], 0.08),
    step: 0.0105,
    color,
    skin: { bones: [B.Spine] },
    keep: 0.32,
  }
}

export function trousersPiece(rig: Rig, color: string): Piece {
  const leg = (side: SideBones): Sdf =>
    blend(
      0.035,
      limb(rig.at(side.hip), rig.at(side.hip, 0, -THIGH), 0.083, 0.057),
      limb(rig.at(side.knee), rig.at(side.knee, 0, -SHIN), 0.057, 0.047),
      ellipsoid(rig.at(side.knee, 0, -0.13, -0.014), [0.052, 0.12, 0.052]),
    )
  const seat = ellipsoid(rig.at(B.Root, 0, 0.03, -0.008), [0.138, 0.105, 0.1])
  return {
    shape: blend(0.05, seat, union(...SIDES.map(leg))),
    ...around([rig.at(B.Root, 0, 0.06), rig.at(B.FootL), rig.at(B.FootR)], 0.13),
    step: 0.017,
    color,
    skin: { bones: LEG_BONES, splitLegs: true },
    keep: 0.35,
  }
}

export interface RobeFit {
  readonly top: number
  readonly hem: number
  readonly waist: readonly [number, number]
  readonly foot: readonly [number, number]
  readonly folds: number
}
export function robe(rig: Rig, fit: RobeFit): Sdf {
  const [ox, oy, oz] = rig.at(B.Root)
  const drop = fit.top - fit.hem
  const cone: Sdf = (x, y, z) => {
    const t = Math.min(1, Math.max(0, (oy + fit.top - y) / drop))
    const open = t ** 0.8
    const rx = fit.waist[0] + (fit.foot[0] - fit.waist[0]) * open
    const rz = fit.waist[1] + (fit.foot[1] - fit.waist[1]) * open
    const px = (x - ox) / rx
    const pz = (z - oz) / rz
    const angle = Math.atan2(pz, px)
    const pleat = fit.folds * t * (Math.cos(angle * 11 + 0.6) + 0.5 * Math.cos(angle * 7 - 1.1))
    return (Math.hypot(px, pz) - 1) * Math.min(rx, rz) - pleat
  }
  return intersect(0.012, cone, below(oy + fit.top), above(oy + fit.hem))
}

export function robePiece(rig: Rig, fit: RobeFit, color: string, extra: Partial<Piece> = {}): Piece {
  const reach = Math.max(...fit.foot) + 0.03
  return {
    shape: robe(rig, fit),
    ...around([rig.at(B.Root, 0, fit.top - reach), rig.at(B.Root, 0, fit.hem + reach)], reach + 0.03),
    step: 0.018,
    color,
    skin: { bones: LEG_BONES, softness: 4e-3 },
    keep: 0.32,
    ...extra,
  } as Piece
}
