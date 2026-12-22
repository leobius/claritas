import {
  ANKLE_HEIGHT,
  KNEE_RADIUS,
  SHIN,
  STAND_HIP,
  THIGH,
  hangingHand,
  makeBody,
  mixVec,
  prayingHand,
  vec,
  type BodyPose,
  type Point,
} from './body'
import { cycleFade, drift, shotAt, type Choreography, type Frame, type Move } from './choreography'
import { PRAYING, assemblyAt, neighborsOf } from './assembly'
import { KNEEL } from './pewPoses'
import { gait, type Swing } from './gait'
import { captionAt, easeInOut, sampleKeys, wrap, type Keys } from './motion'

export const CYCLE_SECONDS = 12
export const KNEEL_TIME = 5.6

const START = -1.05
const STEP = 0.55
const STOP = START + 2 * STEP
const KNEEL_BACK = 0.34
const KNEE_FORWARD = 0.03
const KNEEL_HIP_Z = STOP - KNEEL_BACK
const KNEEL_HIP_Y = KNEE_RADIUS + Math.sqrt(THIGH * THIGH - KNEE_FORWARD * KNEE_FORWARD)
const SHIN_RISE = 0.2
const KNEEL_ANKLE: Point = {
  z: KNEEL_HIP_Z + KNEE_FORWARD - SHIN * Math.cos(SHIN_RISE),
  y: KNEE_RADIUS + SHIN * Math.sin(SHIN_RISE),
}

const DOWN = 3.8
const DOWN_END = 5.1
const UP = 6.4
const UP_END = 7.7
const JOIN = [2.6, 3.4] as const

const LEFT_SWINGS: readonly Swing[] = [
  { start: 0.5, end: 1.3, from: START, to: START + STEP },
  { start: 1.95, end: 2.8, from: START + STEP, to: STOP },
]
const RIGHT_SWINGS: readonly Swing[] = [{ start: 1.15, end: 2.05, from: START, to: STOP }]

const HIP_Z: Keys = [
  [0.4, START],
  [2.9, STOP],
  [DOWN, STOP],
  [4.2, STOP - 0.08],
  [DOWN_END, KNEEL_HIP_Z],
  [UP, KNEEL_HIP_Z],
  [7.3, STOP - 0.08],
  [UP_END, STOP],
  [8.0, STOP - 0.015],
  [8.4, STOP],
]

const HIP_Y: Keys = [
  [DOWN, STAND_HIP],
  [4.2, STAND_HIP - 0.04],
  [DOWN_END, KNEEL_HIP_Y],
  [UP, KNEEL_HIP_Y],
  [7.3, STAND_HIP - 0.04],
  [UP_END, STAND_HIP],
  [8.0, STAND_HIP - 0.012],
  [8.4, STAND_HIP],
]

const WEIGHT: Keys = [
  [3.3, 0],
  [3.8, 1],
  [4.6, 0],
  [UP + 0.3, 0],
  [7.1, 1],
  [7.9, 0],
]

const RIGHT_Z: Keys = [
  [DOWN, STOP],
  [4.4, STOP - 0.42],
  [DOWN_END, KNEEL_ANKLE.z],
  [UP, KNEEL_ANKLE.z],
  [7.1, STOP - 0.42],
  [UP_END, STOP],
]

const RIGHT_Y: Keys = [
  [DOWN, ANKLE_HEIGHT],
  [4.4, 0.17],
  [DOWN_END, KNEEL_ANKLE.y],
  [UP, KNEEL_ANKLE.y],
  [7.1, 0.17],
  [UP_END, ANKLE_HEIGHT],
]

const RIGHT_FOOT: Keys = [
  [DOWN, 0],
  [4.4, 0.45],
  [DOWN_END, 1.05],
  [UP, 1.05],
  [7.1, 0.45],
  [UP_END, 0],
]

const TORSO: Keys = [
  [0.3, 0],
  [0.8, 0.045],
  [2.6, 0.045],
  [3.2, 0],
  [DOWN, 0],
  [4.3, 0.04],
  [DOWN_END, 0],
  [UP, 0],
  [7.0, 0.04],
  [UP_END, 0],
]

const HEAD: Keys = [
  [0.3, 0],
  [0.8, 0.06],
  [3.0, 0.06],
  [DOWN, 0],
  [DOWN_END, 0.22],
  [UP, 0.22],
  [UP_END, 0],
  [8.4, 0],
  [9.1, 0.55],
  [9.9, 0.55],
  [10.6, 0],
]

const CAPTIONS = [
  { from: 0, text: 'Caminhe até o sacrário com calma' },
  { from: 3.2, text: 'Junte as mãos e olhe para o sacrário' },
  { from: 3.9, text: 'Leve o joelho direito ao chão, corpo ereto' },
  { from: 6.4, text: 'Levante-se sem pressa' },
  { from: 8.6, text: 'Uma breve inclinação, e siga para o banco' },
]

function rightAnkle(t: number, walking: Point): Point {
  if (t < DOWN || t > UP_END) return walking
  return { z: sampleKeys(RIGHT_Z, t), y: sampleKeys(RIGHT_Y, t) }
}

export function bodyAt(seconds: number): BodyPose {
  const t = wrap(seconds, CYCLE_SECONDS)
  const along = sampleKeys(HIP_Z, t)
  const step = gait(LEFT_SWINGS, RIGHT_SWINGS, along, t)
  const walking = t < 3.0
  const join = easeInOut((t - JOIN[0]) / (JOIN[1] - JOIN[0]))
  const weight = sampleKeys(WEIGHT, t)
  return makeBody({
    along,
    hipY: walking ? step.hipY : sampleKeys(HIP_Y, t),
    shift: step.shift + 0.022 * weight,
    sway: step.sway - 0.035 * weight,
    torsoPitch: sampleKeys(TORSO, t),
    headPitch: sampleKeys(HEAD, t),
    leftAnkle: step.left,
    rightAnkle: rightAnkle(t, step.right),
    rightFoot: t >= DOWN && t <= UP_END ? sampleKeys(RIGHT_FOOT, t) : 0,
    leftHand: mixVec(hangingHand(1, walking ? step.leftArm : 0), prayingHand(1), join),
    rightHand: mixVec(hangingHand(-1, walking ? step.rightArm : 0), prayingHand(-1), join),
  })
}

const ARRIVING: Move = {
  from: { position: vec(-1.75, 1.7, -4.1), target: vec(0.15, 1.5, 1.6), fov: 50 },
  to: { position: vec(-1.55, 1.55, -3.2), target: vec(0.1, 1.2, 1.3), fov: 48 },
}
const KNEELING: Move = {
  from: { position: vec(-2.15, 0.92, -0.85), target: vec(0.1, 0.82, 0.25), fov: 46 },
  to: { position: vec(-1.98, 0.98, -0.5), target: vec(0.1, 0.92, 0.3), fov: 46 },
}
const LEAVING_VIEW: Move = {
  from: { position: vec(0.5, 1.75, -3.4), target: vec(0, 1.6, 3), fov: 46 },
  to: { position: vec(0.3, 1.8, -2.9), target: vec(0, 1.75, 3), fov: 46 },
}
const CUTS = [
  { from: 0, to: DOWN - 0.1, move: ARRIVING },
  { from: DOWN - 0.1, to: UP_END + 0.3, move: KNEELING },
  { from: UP_END + 0.3, to: CYCLE_SECONDS, move: LEAVING_VIEW },
] as const

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, CYCLE_SECONDS)
  const cut = CUTS.find((c) => t < c.to) ?? CUTS[CUTS.length - 1]
  const shot = shotAt(cut.move, (t - cut.from) / (cut.to - cut.from))
  return {
    actors: [bodyAt(t)],
    assembly: assemblyAt(PRAYING, KNEEL, KNEEL, 1, 1),
    shot: { ...shot, position: drift(shot.position, seconds, 0.2) },
    fade: cycleFade(t, CYCLE_SECONDS),
  }
}

export const genuflection: Choreography = {
  id: 'genuflexao',
  duration: CYCLE_SECONDS,
  staticTime: KNEEL_TIME,
  cast: ['faithful'],
  assembly: neighborsOf(PRAYING),
  frame: frameAt,
  caption: (seconds) => captionAt(CAPTIONS, wrap(seconds, CYCLE_SECONDS)),
}
