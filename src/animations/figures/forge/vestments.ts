import { FOREARM, UPPER_ARM } from '../../body'
import { ARM_BONES, LEG_BONES, robe, sleeve, spinePoint, torso, type TorsoFit } from './garments'
import { around, type Piece } from './pieces'
import { above, below, blend, grow, intersect, limb, polygonDistance, union, type Sdf } from './sdf'
import { B, SIDES, type Rig } from '../skeleton'

const GOLD = '#d9b556'
const CHASUBLE_SKIN = { bones: [B.Spine, B.Root, B.HipL, B.HipR, B.ShoulderL, B.ShoulderR], softness: 2.5e-3 } as const
const OUTLINE: readonly (readonly [number, number])[] = [
  [-0.01, 0.54],
  [0.08, 0.53],
  [0.18, 0.515],
  [0.27, 0.465],
  [0.365, 0.36],
  [0.452, 0.24],
  [0.445, 0.13],
  [0.39, -0.06],
  [0.31, -0.28],
  [0.215, -0.45],
  [0.1, -0.54],
  [-0.01, -0.56],
]

function chasubleShape(rig: Rig, fit: TorsoFit): Sdf {
  const origin = rig.at(B.Spine)
  const outline: Sdf = (x, y) => polygonDistance(OUTLINE, Math.abs(x - origin[0]), y - origin[1])
  const body = robe(rig, { top: 0.4, hem: -0.6, waist: [0.17, 0.128], foot: [0.25, 0.2], folds: 0.009 })
  const arms = SIDES.map((side) => limb(rig.at(side.shoulder), rig.at(side.shoulder, 0, -UPPER_ARM - 0.02), 0.076, 0.078))
  const panel: Sdf = (x, y, z) => {
    const drop = Math.max(0, 0.3 - (y - origin[1]))
    return Math.abs(z - origin[2]) - 0.026 - 0.012 * Math.min(1, drop * 2) * Math.cos(x * 52)
  }
  return intersect(0.018, blend(0.07, grow(torso(rig, fit), 0.022), body, ...arms, panel), outline, below(spinePoint(rig)(0.492)[1], 0.3))
}

export function chasublePieces(rig: Rig, fit: TorsoFit, color: string): readonly Piece[] {
  const s = spinePoint(rig)
  const cloth = chasubleShape(rig, fit)
  const bounds = around([s(0.52), s(-0.58), s(0, 0.4), s(0, -0.4), s(0, 0, 0.2), s(0, 0, -0.2)], 0.05)
  const raised = grow(cloth, 0.006)
  const upright: Sdf = (x) => Math.abs(x) - 0.034
  const arms: Sdf = (x, y) => Math.max(Math.abs(y - s(0.27)[1]) - 0.03, Math.abs(x) - 0.115)
  return [
    { shape: cloth, ...bounds, step: 0.0165, color, skin: CHASUBLE_SKIN, recolor: true, keep: 0.32 },
    { shape: intersect(0.004, raised, union(upright, arms)), ...bounds, step: 0.0125, color: GOLD, skin: CHASUBLE_SKIN, keep: 0.22 },
  ]
}

function surpliceShape(rig: Rig, fit: TorsoFit): Sdf {
  const s = spinePoint(rig)
  const arms = SIDES.map((side) =>
    blend(
      0.03,
      limb(rig.at(side.shoulder), rig.at(side.shoulder, 0, -UPPER_ARM), 0.064, 0.074),
      limb(rig.at(side.elbow), rig.at(side.elbow, 0, -FOREARM * 0.55), 0.074, 0.084),
    ),
  )
  const top = intersect(0.01, blend(0.045, grow(torso(rig, fit), 0.012), ...arms), below(s(0.497)[1], 0.35), above(s(-0.1)[1]))
  return blend(0.04, top, robe(rig, { top: 0.16, hem: -0.44, waist: [0.165, 0.122], foot: [0.225, 0.178], folds: 0.011 }))
}

export function surplicePiece(rig: Rig, fit: TorsoFit, color: string): Piece {
  const s = spinePoint(rig)
  return {
    shape: surpliceShape(rig, fit),
    ...around([s(0.5), s(-0.5), rig.at(B.HandL), rig.at(B.HandR), s(0, 0, 0.2), s(0, 0, -0.2)], 0.06),
    step: 0.0165,
    color,
    skin: { bones: [...ARM_BONES, B.HipL, B.HipR], softness: 1.6e-3 },
    keep: 0.32,
  }
}

export function stolePiece(rig: Rig, fit: TorsoFit, color: string): Piece {
  const s = spinePoint(rig)
  const raised = grow(surpliceShape(rig, fit), 0.007)
  const bands: Sdf = (x, y) => Math.abs(Math.abs(x) - 0.062 - Math.max(0, 0.1 - (y - s(0)[1])) * 0.02) - 0.027
  const front: Sdf = (_x, _y, z) => -0.045 - z
  const nape = limb(s(0.478, -0.075, -0.045), s(0.478, 0.075, -0.045), 0.024, 0.024)
  return {
    shape: union(intersect(0.004, raised, bands, front, above(s(-0.4)[1])), nape),
    ...around([s(0.52), s(-0.42), s(0, 0.12, 0.2), s(0, -0.12, -0.08)], 0.04),
    step: 0.0125,
    color,
    skin: { bones: [B.Spine, B.Root, B.HipL, B.HipR], softness: 1.6e-3 },
    recolor: true,
    keep: 0.25,
  }
}

export function cassockTop(rig: Rig, fit: TorsoFit, color: string): Piece {
  const s = spinePoint(rig)
  const arms = SIDES.map((side) => sleeve(rig, side, { shoulder: 0.055, elbow: 0.047, wrist: 0.037 }))
  return {
    shape: intersect(0.01, blend(0.045, torso(rig, fit), ...arms), above(s(-0.06)[1]), below(s(0.497)[1], 0.35)),
    ...around([s(-0.06), s(0.5), rig.at(B.HandL), rig.at(B.HandR)], 0.14),
    step: 0.017,
    color,
    skin: { bones: ARM_BONES },
    keep: 0.32,
  }
}

export function albSleeves(rig: Rig, color: string): readonly Piece[] {
  return SIDES.map((side): Piece => {
    const elbow = rig.at(side.elbow, 0, -0.075)
    const wrist = rig.at(side.elbow, 0, -FOREARM + 0.05)
    return {
      shape: limb(elbow, wrist, 0.043, 0.064),
      ...around([elbow, wrist], 0.09),
      step: 0.0145,
      color,
      skin: { bones: [side.elbow] },
      keep: 0.32,
    }
  })
}

export function robeSkirt(rig: Rig, color: string): Piece {
  return {
    shape: robe(rig, { top: 0.14, hem: -0.895, waist: [0.158, 0.116], foot: [0.235, 0.19], folds: 0.012 }),
    ...around([rig.at(B.Root, 0.25, 0.14, 0.21), rig.at(B.Root, -0.25, -0.9, -0.21)], 0.05),
    step: 0.018,
    color,
    skin: { bones: LEG_BONES, softness: 4e-3 },
    keep: 0.32,
  }
}
