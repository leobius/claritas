import { clamp, easeInOut } from './motion'

export interface Vec3 {
  readonly x: number
  readonly y: number
  readonly z: number
}

export interface Point {
  readonly z: number
  readonly y: number
}

export interface LegPose {
  readonly hip: number
  readonly knee: number
  readonly foot: number
}

export interface ArmPose {
  readonly upper: Vec3
  readonly fore: Vec3
}

export interface BodyPose {
  readonly x: number
  readonly z: number
  readonly yaw: number
  readonly along: number
  readonly hipY: number
  readonly sway: number
  readonly torsoPitch: number
  readonly headPitch: number
  readonly headYaw: number
  readonly left: LegPose
  readonly right: LegPose
  readonly leftArm: ArmPose
  readonly rightArm: ArmPose
}

export interface BodyInput {
  readonly origin?: { readonly x: number; readonly z: number }
  readonly yaw?: number
  readonly along: number
  readonly shift?: number
  readonly hipY: number
  readonly sway?: number
  readonly torsoPitch?: number
  readonly headPitch?: number
  readonly headYaw?: number
  readonly leftAnkle: Point
  readonly rightAnkle: Point
  readonly leftFoot?: number
  readonly rightFoot?: number
  readonly leftHand: Vec3
  readonly rightHand: Vec3
}

export const THIGH = 0.44
export const SHIN = 0.44
export const ANKLE_HEIGHT = 0.07
export const KNEE_RADIUS = 0.045
export const STAND_HIP = THIGH + SHIN + ANKLE_HEIGHT - 0.004
export const SPINE_BASE = 0.06
export const NECK = 0.5
export const SHOULDER: Vec3 = { x: 0.19, y: 0.41, z: 0 }
export const UPPER_ARM = 0.28
export const FOREARM = 0.24
export const HAND = 0.1
const REACH = FOREARM + HAND

export type Side = 1 | -1

export const vec = (x: number, y: number, z: number): Vec3 => ({ x, y, z })
const add = (a: Vec3, b: Vec3): Vec3 => vec(a.x + b.x, a.y + b.y, a.z + b.z)
const sub = (a: Vec3, b: Vec3): Vec3 => vec(a.x - b.x, a.y - b.y, a.z - b.z)
const scale = (a: Vec3, k: number): Vec3 => vec(a.x * k, a.y * k, a.z * k)
const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z
const length = (a: Vec3): number => Math.sqrt(dot(a, a))
const unit = (a: Vec3): Vec3 => scale(a, 1 / Math.max(1e-9, length(a)))

export function solveLeg(hip: Point, ankle: Point): { hip: number; knee: number } {
  const dz = ankle.z - hip.z
  const dy = ankle.y - hip.y
  const reach = clamp(Math.abs(THIGH - SHIN) + 1e-6, THIGH + SHIN - 1e-6, Math.hypot(dz, dy))
  const toward = Math.atan2(dz, -dy)
  const atHip = Math.acos(clamp(-1, 1, (THIGH * THIGH + reach * reach - SHIN * SHIN) / (2 * THIGH * reach)))
  const atKnee = Math.acos(clamp(-1, 1, (THIGH * THIGH + SHIN * SHIN - reach * reach) / (2 * THIGH * SHIN)))
  return { hip: toward + atHip, knee: Math.PI - atKnee }
}

export function legJoints(pose: BodyPose, side: 'left' | 'right') {
  const leg = pose[side]
  const hip = { z: pose.along, y: pose.hipY }
  const knee = { z: hip.z + THIGH * Math.sin(leg.hip), y: hip.y - THIGH * Math.cos(leg.hip) }
  const shin = leg.hip - leg.knee
  const ankle = { z: knee.z + SHIN * Math.sin(shin), y: knee.y - SHIN * Math.cos(shin) }
  return { hip, knee, ankle }
}

export function shoulderOf(side: Side): Vec3 {
  return vec(side * SHOULDER.x, SHOULDER.y, SHOULDER.z)
}

export function solveArm(side: Side, tip: Vec3, foreLength = REACH): ArmPose {
  const shoulder = shoulderOf(side)
  const toTip = sub(tip, shoulder)
  const reach = clamp(Math.abs(UPPER_ARM - foreLength) + 1e-4, UPPER_ARM + foreLength - 1e-4, length(toTip))
  const axis = unit(toTip)
  const along = (UPPER_ARM * UPPER_ARM + reach * reach - foreLength * foreLength) / (2 * reach)
  const height = Math.sqrt(Math.max(0, UPPER_ARM * UPPER_ARM - along * along))
  const hint = vec(side * 0.5, -1, 0.35)
  const pole = unit(sub(hint, scale(axis, dot(hint, axis))))
  const elbow = add(add(shoulder, scale(axis, along)), scale(pole, height))
  const end = add(shoulder, scale(axis, reach))
  return { upper: unit(sub(elbow, shoulder)), fore: unit(sub(end, elbow)) }
}

export function fingertip(arm: ArmPose, side: Side): Vec3 {
  return add(add(shoulderOf(side), scale(arm.upper, UPPER_ARM)), scale(arm.fore, REACH))
}

export function hangingHand(side: Side, swing = 0): Vec3 {
  return vec(side * 0.235, -0.2 + Math.abs(swing) * 0.08, 0.035 + swing)
}

export function prayingHand(side: Side, lift = 0): Vec3 {
  return vec(side * 0.02, 0.33 + lift, 0.27)
}

export function makeBody(input: BodyInput): BodyPose {
  const yaw = input.yaw ?? 0
  const origin = input.origin ?? { x: 0, z: 0 }
  const shift = input.shift ?? 0
  const hip: Point = { z: input.along, y: input.hipY }
  const left = solveLeg(hip, input.leftAnkle)
  const right = solveLeg(hip, input.rightAnkle)
  return {
    x: origin.x + Math.sin(yaw) * input.along + Math.cos(yaw) * shift,
    z: origin.z + Math.cos(yaw) * input.along - Math.sin(yaw) * shift,
    yaw,
    along: input.along,
    hipY: input.hipY,
    sway: input.sway ?? 0,
    torsoPitch: input.torsoPitch ?? 0,
    headPitch: input.headPitch ?? 0,
    headYaw: input.headYaw ?? 0,
    left: { ...left, foot: input.leftFoot ?? 0 },
    right: { ...right, foot: input.rightFoot ?? 0 },
    leftArm: solveArm(1, input.leftHand),
    rightArm: solveArm(-1, input.rightHand),
  }
}

const LIPS = vec(0, 0.052, 0.096)

function pitched(p: Vec3, angle: number): Vec3 {
  return vec(p.x, p.y * Math.cos(angle) - p.z * Math.sin(angle), p.y * Math.sin(angle) + p.z * Math.cos(angle))
}

function turned(p: Vec3, yaw: number): Vec3 {
  return vec(p.x * Math.cos(yaw) + p.z * Math.sin(yaw), p.y, p.z * Math.cos(yaw) - p.x * Math.sin(yaw))
}

export function mouthOf(pose: BodyPose): Vec3 {
  const inTorso = add(vec(0, NECK, 0), pitched(LIPS, pose.headPitch))
  return add(vec(pose.x, pose.hipY + SPINE_BASE, pose.z), turned(pitched(inTorso, pose.torsoPitch), pose.yaw))
}

export function toTorso(pose: Pick<BodyPose, 'x' | 'z' | 'yaw' | 'hipY' | 'torsoPitch'>, point: Vec3): Vec3 {
  return pitched(turned(sub(point, vec(pose.x, pose.hipY + SPINE_BASE, pose.z)), -pose.yaw), -pose.torsoPitch)
}

export function standing(along: number, extra: Partial<BodyInput> = {}): BodyPose {
  return makeBody({
    along,
    hipY: STAND_HIP,
    leftAnkle: { z: along, y: ANKLE_HEIGHT },
    rightAnkle: { z: along, y: ANKLE_HEIGHT },
    leftHand: hangingHand(1),
    rightHand: hangingHand(-1),
    ...extra,
  })
}

export function mixVec(a: Vec3, b: Vec3, k: number): Vec3 {
  return vec(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k)
}

export function distance(a: Vec3, b: Vec3): number {
  return length(sub(a, b))
}

export type HandKeys = readonly (readonly [number, Vec3])[]

export function pathAt(keys: HandKeys, t: number): Vec3 {
  if (t <= keys[0][0]) return keys[0][1]
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) return mixVec(keys[i - 1][1], keys[i][1], easeInOut((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])))
  }
  return keys[keys.length - 1][1]
}

export const CROSS_BELLY: Vec3 = { x: 0, y: 0.13, z: 0.14 }

export const SIGN_OF_CROSS: HandKeys = [
  [0, prayingHand(-1)],
  [0.6, vec(0, 0.655, 0.115)],
  [1.1, vec(0, 0.655, 0.115)],
  [1.6, CROSS_BELLY],
  [2.0, CROSS_BELLY],
  [2.5, vec(0.16, 0.37, 0.09)],
  [2.9, vec(0.16, 0.37, 0.09)],
  [3.4, vec(-0.16, 0.37, 0.09)],
  [3.8, vec(-0.16, 0.37, 0.09)],
  [4.4, prayingHand(-1)],
]
