import { ANKLE_HEIGHT, STAND_HIP, SHIN, THIGH, type Point } from './body'
import { easeInOut } from './motion'

export interface Swing {
  readonly start: number
  readonly end: number
  readonly from: number
  readonly to: number
}

const STEP_LIFT = 0.075
const LEG_REACH = THIGH + SHIN - 0.006
const ARM_SWING = 0.26
const SHIFT = 0.024
const ROLL = 0.05

export function footAt(swings: readonly Swing[], t: number, rest = 0): Point {
  if (swings.length === 0) return { z: rest, y: ANKLE_HEIGHT }
  let z = swings[0].from
  for (const s of swings) {
    if (t < s.start) return { z, y: ANKLE_HEIGHT }
    if (t <= s.end) {
      const u = (t - s.start) / (s.end - s.start)
      return { z: s.from + (s.to - s.from) * easeInOut(u), y: ANKLE_HEIGHT + STEP_LIFT * Math.sin(Math.PI * u) }
    }
    z = s.to
  }
  return { z, y: ANKLE_HEIGHT }
}

function swingPhase(swings: readonly Swing[], t: number): number {
  for (const s of swings) if (t >= s.start && t <= s.end) return Math.sin((Math.PI * (t - s.start)) / (s.end - s.start))
  return 0
}

export function hipHeight(along: number, feet: readonly Point[], rest = STAND_HIP): number {
  return feet.reduce((h, f) => Math.min(h, f.y + Math.sqrt(Math.max(0, LEG_REACH * LEG_REACH - (f.z - along) ** 2))), rest)
}

export interface Gait {
  readonly left: Point
  readonly right: Point
  readonly hipY: number
  readonly shift: number
  readonly sway: number
  readonly leftArm: number
  readonly rightArm: number
}

export function gait(left: readonly Swing[], right: readonly Swing[], along: number, t: number): Gait {
  const l = footAt(left, t, along)
  const r = footAt(right, t, along)
  const leftLift = swingPhase(left, t)
  const rightLift = swingPhase(right, t)
  const lead = r.z - l.z
  return {
    left: l,
    right: r,
    hipY: hipHeight(along, [l, r]),
    shift: SHIFT * (rightLift - leftLift),
    sway: ROLL * (rightLift - leftLift),
    leftArm: ARM_SWING * lead,
    rightArm: -ARM_SWING * lead,
  }
}

export interface WalkPlan {
  readonly left: readonly Swing[]
  readonly right: readonly Swing[]
  readonly start: number
  readonly end: number
  readonly from: number
  readonly to: number
}

export function planWalk(from: number, to: number, start: number, stepTime = 0.75, maxStep = 0.5): WalkPlan {
  const count = Math.max(1, Math.ceil(Math.abs(to - from) / maxStep))
  const left: Swing[] = []
  const right: Swing[] = []
  let leftZ = from
  let rightZ = from
  for (let i = 0; i <= count; i++) {
    const target = i === count ? to : from + ((to - from) * (i + 1)) / count
    const s = start + i * stepTime
    const swing = { start: s, end: s + stepTime * 0.92 }
    if (i % 2 === 0) {
      right.push({ ...swing, from: rightZ, to: target })
      rightZ = target
    } else {
      left.push({ ...swing, from: leftZ, to: target })
      leftZ = target
    }
  }
  return { left, right, start, end: start + (count + 1) * stepTime, from, to }
}

export function walkAlong(plan: WalkPlan, t: number): number {
  return plan.from + (plan.to - plan.from) * easeInOut((t - plan.start + 0.1) / (plan.end - plan.start - 0.1))
}
