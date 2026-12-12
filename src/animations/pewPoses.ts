import { KNEE_RADIUS, SHIN, STAND_HIP, THIGH, makeBody, mixVec, prayingHand, vec, type BodyPose, type Side, type Vec3 } from './body'
import { easeInOut } from './motion'

export const ROW_Z = -2.35
export const PEW_X = -1.25
export const KNEELER_TOP = 0.16

export interface Posture {
  readonly hipZ: number
  readonly hipY: number
  readonly ankleZ: number
  readonly ankleY: number
  readonly foot: number
  readonly torso: number
  readonly head: number
  readonly lap: number
}

const KNEE_Y = KNEELER_TOP + KNEE_RADIUS
const KNEE_Z = 0.5
const KNEEL_HIP_Z = KNEE_Z - 0.03
const SHIN_DROP = 0.15

export const STAND: Posture = { hipZ: 0.28, hipY: STAND_HIP, ankleZ: 0.28, ankleY: 0.07, foot: 0, torso: 0, head: 0.05, lap: 0 }
export const SIT: Posture = { hipZ: 0.03, hipY: 0.53, ankleZ: 0.34, ankleY: 0.07, foot: 0, torso: -0.04, head: 0.08, lap: 1 }
export const KNEEL: Posture = {
  hipZ: KNEEL_HIP_Z,
  hipY: KNEE_Y + Math.sqrt(THIGH * THIGH - 0.03 * 0.03),
  ankleZ: KNEE_Z - SHIN * Math.cos(SHIN_DROP),
  ankleY: KNEE_Y - SHIN * Math.sin(SHIN_DROP),
  foot: 1.0,
  torso: 0.06,
  head: 0.25,
  lap: 0,
}
export const SITTING_DOWN: Posture = { hipZ: 0.12, hipY: 0.72, ankleZ: 0.33, ankleY: 0.07, foot: 0, torso: 0.38, head: 0.1, lap: 0.5 }
export const GOING_DOWN: Posture = { hipZ: 0.3, hipY: 0.82, ankleZ: 0.3, ankleY: 0.09, foot: 0.3, torso: 0.2, head: 0.1, lap: 0.3 }
export const RISING: Posture = { hipZ: 0.36, hipY: 0.74, ankleZ: 0.22, ankleY: 0.1, foot: 0.4, torso: 0.18, head: 0.1, lap: 0 }

export function mixPosture(a: Posture, b: Posture, k: number): Posture {
  const e = easeInOut(k)
  const m = (x: number, y: number) => x + (y - x) * e
  return {
    hipZ: m(a.hipZ, b.hipZ),
    hipY: m(a.hipY, b.hipY),
    ankleZ: m(a.ankleZ, b.ankleZ),
    ankleY: m(a.ankleY, b.ankleY),
    foot: m(a.foot, b.foot),
    torso: m(a.torso, b.torso),
    head: m(a.head, b.head),
    lap: m(a.lap, b.lap),
  }
}

export type PostureKeys = readonly (readonly [number, Posture])[]

export function samplePosture(keys: PostureKeys, t: number): Posture {
  if (t <= keys[0][0]) return keys[0][1]
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) return mixPosture(keys[i - 1][1], keys[i][1], (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]))
  }
  return keys[keys.length - 1][1]
}

function lapHand(side: Side): Vec3 {
  return vec(side * 0.1, 0.0, 0.3)
}

export interface HandOverride {
  readonly left?: Vec3
  readonly right?: Vec3
}

export function bodyInPew(p: Posture, row = ROW_Z, x = PEW_X, override: HandOverride = {}): BodyPose {
  const rest = (side: Side) => mixVec(prayingHand(side, p.lap > 0 ? 0 : 0.02), lapHand(side), p.lap)
  const hand = (side: Side) => (side === 1 ? override.left : override.right) ?? rest(side)
  return makeBody({
    origin: { x, z: row },
    along: p.hipZ,
    hipY: p.hipY,
    torsoPitch: p.torso,
    headPitch: p.head,
    leftAnkle: { z: p.ankleZ, y: p.ankleY },
    rightAnkle: { z: p.ankleZ, y: p.ankleY },
    leftFoot: p.foot,
    rightFoot: p.foot,
    leftHand: hand(1),
    rightHand: hand(-1),
  })
}
