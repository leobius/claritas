import { FOREARM, HAND, distance, fingertip, mixVec, solveArm, vec, type ArmPose, type Side, type Vec3 } from './body'
import { easeInOut } from './motion'

const TOUCHING = 0.045
const APART = 0.11
const LOW = 0.2
const CHEST = 0.28
const HALF_PALM = 0.016
const FINGERS_UP = vec(0, 0.74, 0.673)

export interface JoinedArm extends ArmPose {
  readonly hand: Vec3
}

export function joinedAmount(left: ArmPose, right: ArmPose): number {
  const a = fingertip(left, 1)
  const b = fingertip(right, -1)
  const near = easeInOut((APART - distance(a, b)) / (APART - TOUCHING))
  return near * easeInOut((Math.min(a.y, b.y) - LOW) / (CHEST - LOW))
}

function unit(v: Vec3): Vec3 {
  const length = Math.hypot(v.x, v.y, v.z) || 1
  return vec(v.x / length, v.y / length, v.z / length)
}

export function joinHands(arm: ArmPose, side: Side, middle: Vec3, amount: number): JoinedArm {
  if (amount <= 0) return { ...arm, hand: arm.fore }
  const tip = vec(side * HALF_PALM, middle.y, middle.z)
  const wrist = vec(tip.x, tip.y - FINGERS_UP.y * HAND, tip.z - FINGERS_UP.z * HAND)
  const folded = solveArm(side, wrist, FOREARM)
  return {
    upper: unit(mixVec(arm.upper, folded.upper, amount)),
    fore: unit(mixVec(arm.fore, folded.fore, amount)),
    hand: unit(mixVec(arm.fore, FINGERS_UP, amount)),
  }
}

export function posedArms(left: ArmPose, right: ArmPose): readonly [JoinedArm, JoinedArm] {
  const amount = joinedAmount(left, right)
  const middle = mixVec(fingertip(left, 1), fingertip(right, -1), 0.5)
  return [joinHands(left, 1, middle, amount), joinHands(right, -1, middle, amount)]
}
