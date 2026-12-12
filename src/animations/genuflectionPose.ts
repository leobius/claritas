export interface Point {
  readonly z: number
  readonly y: number
}

export interface LegPose {
  readonly hip: number
  readonly knee: number
  readonly foot: number
}

export interface Pose {
  readonly rootZ: number
  readonly hipY: number
  readonly torsoPitch: number
  readonly headPitch: number
  readonly left: LegPose
  readonly right: LegPose
}

export interface LegJoints {
  readonly hip: Point
  readonly knee: Point
  readonly ankle: Point
}

type Keys = readonly (readonly [number, number])[]

export const THIGH = 0.44
export const SHIN = 0.44
export const ANKLE_HEIGHT = 0.07
export const KNEE_RADIUS = 0.045
export const CYCLE_SECONDS = 11
export const KNEEL_TIME = 5.3

const START_Z = -1.05
const STEP = 0.55
const STOP_Z = START_Z + 2 * STEP
const STAND_HIP = THIGH + SHIN + ANKLE_HEIGHT - 0.004
const KNEEL_BACK = 0.34
const KNEE_FORWARD = 0.03
const KNEEL_HIP_Z = STOP_Z - KNEEL_BACK
const KNEEL_HIP_Y = KNEE_RADIUS + Math.sqrt(THIGH * THIGH - KNEE_FORWARD * KNEE_FORWARD)
const SHIN_RISE = 0.2
const KNEEL_ANKLE: Point = {
  z: KNEEL_HIP_Z + KNEE_FORWARD - SHIN * Math.cos(SHIN_RISE),
  y: KNEE_RADIUS + SHIN * Math.sin(SHIN_RISE),
}
const STEP_LIFT = 0.07
const FADE_SECONDS = 0.6

const DOWN_START = 3.4
const DOWN_END = 4.7
const UP_START = 6.0
const UP_END = 7.3

const HIP_Z: Keys = [
  [0.5, START_Z],
  [3.0, STOP_Z],
  [DOWN_START, STOP_Z],
  [3.8, STOP_Z - 0.08],
  [DOWN_END, KNEEL_HIP_Z],
  [UP_START, KNEEL_HIP_Z],
  [6.9, STOP_Z - 0.08],
  [UP_END, STOP_Z],
]

const HIP_Y: Keys = [
  [DOWN_START, STAND_HIP],
  [3.8, STAND_HIP - 0.04],
  [DOWN_END, KNEEL_HIP_Y],
  [UP_START, KNEEL_HIP_Y],
  [6.9, STAND_HIP - 0.04],
  [UP_END, STAND_HIP],
]

const RIGHT_KNEEL_Z: Keys = [
  [DOWN_START, STOP_Z],
  [4.0, STOP_Z - 0.42],
  [DOWN_END, KNEEL_ANKLE.z],
  [UP_START, KNEEL_ANKLE.z],
  [6.7, STOP_Z - 0.42],
  [UP_END, STOP_Z],
]

const RIGHT_KNEEL_Y: Keys = [
  [DOWN_START, ANKLE_HEIGHT],
  [4.0, 0.17],
  [DOWN_END, KNEEL_ANKLE.y],
  [UP_START, KNEEL_ANKLE.y],
  [6.7, 0.17],
  [UP_END, ANKLE_HEIGHT],
]

const RIGHT_FOOT: Keys = [
  [DOWN_START, 0],
  [4.0, 0.45],
  [DOWN_END, 1.05],
  [UP_START, 1.05],
  [6.7, 0.45],
  [UP_END, 0],
]

const TORSO: Keys = [
  [0.4, 0],
  [0.9, 0.045],
  [2.7, 0.045],
  [3.2, 0],
]

const HEAD: Keys = [
  [0.4, 0],
  [0.9, 0.08],
  [3.0, 0.08],
  [DOWN_START, 0],
  [DOWN_END, 0.2],
  [UP_START, 0.2],
  [UP_END, 0],
  [7.7, 0],
  [8.4, 0.55],
  [9.1, 0.55],
  [9.8, 0],
]

interface Swing {
  readonly start: number
  readonly end: number
  readonly from: number
  readonly to: number
}

const LEFT_SWINGS: readonly Swing[] = [
  { start: 0.5, end: 1.35, from: START_Z, to: START_Z + STEP },
  { start: 2.1, end: 2.95, from: START_Z + STEP, to: STOP_Z },
]

const RIGHT_SWINGS: readonly Swing[] = [
  { start: 1.25, end: 2.2, from: START_Z, to: STOP_Z },
]

export function clamp01(x: number): number {
  return Math.min(1, Math.max(0, x))
}

export function easeInOut(x: number): number {
  const c = clamp01(x)
  return c * c * (3 - 2 * c)
}

export function wrapTime(seconds: number): number {
  return ((seconds % CYCLE_SECONDS) + CYCLE_SECONDS) % CYCLE_SECONDS
}

export function sampleKeys(keys: Keys, t: number): number {
  if (t <= keys[0][0]) return keys[0][1]
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i]
    if (t <= t1) {
      const [t0, v0] = keys[i - 1]
      return v0 + (v1 - v0) * easeInOut((t - t0) / (t1 - t0))
    }
  }
  return keys[keys.length - 1][1]
}

function footOnFloor(swings: readonly Swing[], t: number): Point {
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

function walkBob(t: number): number {
  if (t < 0.5 || t > 3.0) return 0
  return -0.018 * Math.sin(((t - 0.5) / 0.8) * Math.PI) ** 2
}

export function solveLeg(hip: Point, ankle: Point): { hip: number; knee: number } {
  const dz = ankle.z - hip.z
  const dy = ankle.y - hip.y
  const reach = Math.min(THIGH + SHIN - 1e-6, Math.max(Math.abs(THIGH - SHIN) + 1e-6, Math.hypot(dz, dy)))
  const toward = Math.atan2(dz, -dy)
  const atHip = Math.acos(clamp(-1, 1, (THIGH * THIGH + reach * reach - SHIN * SHIN) / (2 * THIGH * reach)))
  const atKnee = Math.acos(clamp(-1, 1, (THIGH * THIGH + SHIN * SHIN - reach * reach) / (2 * THIGH * SHIN)))
  return { hip: toward + atHip, knee: Math.PI - atKnee }
}

function clamp(min: number, max: number, x: number): number {
  return Math.min(max, Math.max(min, x))
}

export function legJoints(pose: Pose, side: 'left' | 'right'): LegJoints {
  const leg = pose[side]
  const hip = { z: pose.rootZ, y: pose.hipY }
  const knee = { z: hip.z + THIGH * Math.sin(leg.hip), y: hip.y - THIGH * Math.cos(leg.hip) }
  const shin = leg.hip - leg.knee
  const ankle = { z: knee.z + SHIN * Math.sin(shin), y: knee.y - SHIN * Math.cos(shin) }
  return { hip, knee, ankle }
}

function rightAnkle(t: number): Point {
  if (t < DOWN_START || t > UP_END) return footOnFloor(RIGHT_SWINGS, t)
  return { z: sampleKeys(RIGHT_KNEEL_Z, t), y: sampleKeys(RIGHT_KNEEL_Y, t) }
}

export function poseAt(seconds: number): Pose {
  const t = wrapTime(seconds)
  const hip: Point = { z: sampleKeys(HIP_Z, t), y: sampleKeys(HIP_Y, t) + walkBob(t) }
  const left = solveLeg(hip, footOnFloor(LEFT_SWINGS, t))
  const right = solveLeg(hip, rightAnkle(t))
  return {
    rootZ: hip.z,
    hipY: hip.y,
    torsoPitch: sampleKeys(TORSO, t),
    headPitch: sampleKeys(HEAD, t),
    left: { ...left, foot: 0 },
    right: { ...right, foot: sampleKeys(RIGHT_FOOT, t) },
  }
}

export function fadeAt(seconds: number): number {
  const t = wrapTime(seconds)
  if (t < FADE_SECONDS) return 1 - easeInOut(t / FADE_SECONDS)
  if (t > CYCLE_SECONDS - FADE_SECONDS) return easeInOut((t - (CYCLE_SECONDS - FADE_SECONDS)) / FADE_SECONDS)
  return 0
}
