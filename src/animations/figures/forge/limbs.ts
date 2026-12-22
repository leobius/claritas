import { around, type Piece } from './pieces'
import { above, blend, intersect, limb, union } from './sdf'
import { SIDES, type Rig, type SideBones } from '../skeleton'

const FINGERS = [
  { offset: 0.0245, length: 0.036 },
  { offset: 0.0083, length: 0.043 },
  { offset: -0.0083, length: 0.041 },
  { offset: -0.0245, length: 0.031 },
] as const
const SOLE = -0.069

export function handPiece(rig: Rig, side: SideBones, color: string): Piece {
  const p = (inward: number, y: number, z: number) => rig.at(side.hand, -side.sign * inward, y, z)
  const fingers = FINGERS.map(({ offset, length }) => limb(p(0, -0.058, offset), p(0.006, -0.062 - length, offset * 1.05), 0.0092, 0.0073))
  const palm = blend(0.02, limb(p(0, -0.03, -0.018), p(0, -0.03, 0.018), 0.0175, 0.0175), limb(p(0, -0.057, -0.022), p(0, -0.057, 0.022), 0.0125, 0.0125))
  const wrist = limb(p(0, 0.03, 0), p(0, -0.015, 0), 0.025, 0.0235)
  const thumb = blend(0.006, limb(p(0.01, -0.022, 0.024), p(0.017, -0.05, 0.036), 0.0125, 0.0095), limb(p(0.017, -0.05, 0.036), p(0.018, -0.071, 0.034), 0.0095, 0.008))
  return {
    shape: blend(0.016, blend(0.012, palm, wrist), thumb, union(...fingers)),
    ...around([p(0, 0.035, 0), p(0, -0.108, 0)], 0.055),
    step: 0.0055,
    color,
    skin: { bones: [side.hand, side.elbow], softness: 1e-4 },
    keep: 0.5,
  }
}

export function shoePieces(rig: Rig, color: string): readonly Piece[] {
  return SIDES.map((side): Piece => {
    const p = (y: number, z: number) => rig.at(side.foot, 0, y, z)
    const upper = blend(0.03, limb(p(-0.03, -0.035), p(-0.044, 0.135), 0.043, 0.034), limb(p(0.01, -0.012), p(-0.03, 0.03), 0.044, 0.04))
    return {
      shape: intersect(0.008, upper, above(p(SOLE, 0)[1])),
      ...around([p(0, -0.05), p(-0.05, 0.14)], 0.06),
      step: 0.012,
      color,
      skin: { bones: [side.foot] },
      keep: 0.6,
    }
  })
}
