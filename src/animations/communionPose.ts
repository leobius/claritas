import { ANKLE_HEIGHT, KNEE_RADIUS, SHIN, STAND_HIP, THIGH, makeBody, mixVec, prayingHand, vec, type BodyPose, type Vec3 } from './body'
import { cutFade, cycleFade, drift, type Choreography, type Frame } from './choreography'
import { gait, planWalk, walkAlong, type WalkPlan } from './gait'
import { captionAt, clamp, easeInOut, sampleKeys, wrap } from './motion'
import { KNEEL, PEW_X, ROW_Z, bodyInPew } from './pewPoses'

export const DURATION = 25
export const QUEUE = 0.3
export const RECEIVE = 0.72
export const PRIEST_Z = 1.32
const TURN = Math.PI / 2
const EXIT = 2.4

interface Routine {
  readonly approach: WalkPlan
  readonly bowStart: number
  readonly step: WalkPlan
  readonly receive: number
  readonly turnStart: number
  readonly leave: WalkPlan
  readonly kneels: boolean
}

function routine(from: number, start: number, kneels: boolean): Routine {
  const approach = planWalk(from, QUEUE, start)
  const bowStart = approach.end + 0.2
  const step = planWalk(QUEUE, RECEIVE, bowStart + 1.7)
  const receive = step.end + (kneels ? 1.9 : 1.0)
  const turnStart = receive + (kneels ? 1.8 : 0.9)
  const leave = planWalk(0, EXIT, turnStart + 0.9)
  return { approach, bowStart, step, receive, turnStart, leave, kneels }
}

const WOMAN = routine(-0.35, 0.4, false)
const MAIN = routine(-1.05, WOMAN.receive - 0.2, true)
export const MAIN_TIMES = { bow: MAIN.bowStart + 0.75, receive: MAIN.receive, cut: MAIN.leave.end - 0.6 } as const

function walking(plan: WalkPlan, t: number, origin: { x: number; z: number }, yaw: number, hands: Vec3[], head = 0): BodyPose {
  const along = walkAlong(plan, t)
  const g = gait(plan.left, plan.right, along, t)
  return makeBody({
    origin,
    yaw,
    along,
    hipY: g.hipY,
    shift: g.shift,
    sway: g.sway,
    torsoPitch: 0.02,
    headPitch: head,
    leftAnkle: g.left,
    rightAnkle: g.right,
    leftHand: hands[0],
    rightHand: hands[1],
  })
}

const JOINED = [prayingHand(1), prayingHand(-1)]

const KNEEL_HIP = KNEE_RADIUS + THIGH + 0.002
const SHIN_BACK = Math.sqrt(SHIN * SHIN - (ANKLE_HEIGHT - KNEE_RADIUS) ** 2)

export function kneelAmount(r: Routine, t: number): number {
  if (!r.kneels) return 0
  return clamp(0, 1, easeInOut((t - (r.step.end + 0.1)) / 0.8) - easeInOut((t - (r.receive + 0.6)) / 0.8))
}

function kneeling(k: number, head: number): BodyPose {
  const ankle = { z: RECEIVE - SHIN_BACK * k, y: ANKLE_HEIGHT }
  return makeBody({
    origin: { x: 0, z: 0 },
    along: RECEIVE,
    hipY: STAND_HIP + (KNEEL_HIP - STAND_HIP) * k,
    torsoPitch: 0.02 + 0.08 * k,
    headPitch: head,
    leftAnkle: ankle,
    rightAnkle: ankle,
    leftFoot: k,
    rightFoot: k,
    leftHand: JOINED[0],
    rightHand: JOINED[1],
  })
}

export function communicantAt(r: Routine, t: number): BodyPose {
  const nave = { x: 0, z: 0 }
  if (t < r.step.start) {
    const bow = easeInOut((t - r.bowStart) / 0.6) - easeInOut((t - r.bowStart - 1.0) / 0.6)
    const pose = walking(r.approach, t, nave, 0, JOINED, 0.42 * bow)
    return { ...pose, torsoPitch: 0.02 + 0.16 * bow }
  }
  if (t < r.turnStart) {
    const tilt = sampleKeys(
      [
        [r.receive - 0.7, 0],
        [r.receive - 0.3, -0.16],
        [r.receive + 0.25, -0.16],
        [r.receive + 0.7, 0.05],
      ],
      t,
    )
    if (r.kneels && t >= r.step.end) return kneeling(kneelAmount(r, t), tilt)
    return walking(r.step, t, nave, 0, JOINED, tilt)
  }
  const yaw = TURN * easeInOut((t - r.turnStart) / 0.8)
  const spot = { x: 0, z: RECEIVE }
  if (t < r.leave.start) {
    return makeBody({ origin: spot, yaw, along: 0, hipY: STAND_HIP, leftAnkle: { z: 0, y: 0.07 }, rightAnkle: { z: 0, y: 0.07 }, leftHand: JOINED[0], rightHand: JOINED[1], headPitch: 0.1 })
  }
  return walking(r.leave, t, spot, TURN, JOINED, 0.12)
}

const PRIEST_REST = vec(-0.03, 0.3, 0.31)
const PRIEST_GIVE = vec(-0.02, 0.53, 0.48)
const PRIEST_GIVE_LOW = vec(-0.02, 0.2, 0.52)
const CIBORIUM = vec(0.08, 0.2, 0.3)

function giving(t: number, receive: number): number {
  return clamp(0, 1, easeInOut((t - (receive - 0.9)) / 0.6) - easeInOut((t - (receive + 0.25)) / 0.6))
}

export function priestAt(t: number): BodyPose {
  const toWoman = giving(t, WOMAN.receive)
  const toMain = giving(t, MAIN.receive)
  const reach = Math.max(toWoman, toMain)
  const give = toMain > toWoman ? PRIEST_GIVE_LOW : PRIEST_GIVE
  return makeBody({
    origin: { x: 0, z: PRIEST_Z },
    yaw: Math.PI,
    along: 0,
    hipY: STAND_HIP,
    headPitch: 0.15 + 0.1 * reach + 0.2 * toMain,
    torsoPitch: 0.22 * toMain,
    leftAnkle: { z: 0, y: 0.07 },
    rightAnkle: { z: 0, y: 0.07 },
    leftHand: CIBORIUM,
    rightHand: mixVec(PRIEST_REST, give, reach),
  })
}

export function hostVisibleAt(t: number): boolean {
  return ![WOMAN.receive, MAIN.receive].some((r) => t > r + 0.05 && t < r + 0.75)
}

const CAPTIONS = [
  { from: 0, text: 'Na fila, caminhe em recolhimento, de mãos juntas' },
  { from: MAIN.bowStart - 0.2, text: 'Antes de receber, uma breve inclinação de cabeça' },
  { from: MAIN.step.end, text: 'O ideal é comungar de joelhos, a forma tradicional' },
  { from: MAIN.receive - 1.0, text: '“O Corpo de Cristo.” Responda: “Amém.”' },
  { from: MAIN.receive - 0.3, text: 'Na língua: cabeça levemente para trás e boca aberta, sem pressa' },
  { from: MAIN.receive + 0.9, text: 'Comungar de pé também é permitido, como fez quem estava à frente' },
  { from: MAIN.turnStart, text: 'Volte ao banco em silêncio' },
  { from: MAIN_TIMES.cut, text: 'De joelhos, faça a sua ação de graças' },
]

const LINE_CAMERA = vec(-2.25, 1.62, -0.45)
const LINE_TARGET = vec(0.1, 1.12, 0.55)
const PEW_CAMERA = vec(0.75, 1.72, ROW_Z + 1.55)
const PEW_TARGET = vec(PEW_X + 0.05, 0.72, ROW_Z + 0.15)

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  const inPew = t >= MAIN_TIMES.cut
  const main = inPew ? bodyInPew({ ...KNEEL, head: 0.35 }) : communicantAt(MAIN, t)
  const woman = t < WOMAN.leave.end ? communicantAt(WOMAN, t) : null
  return {
    actors: [main, inPew ? null : woman, priestAt(t)],
    shot: inPew
      ? { position: drift(PEW_CAMERA, seconds, 0.3), target: PEW_TARGET, fov: 50 }
      : { position: drift(LINE_CAMERA, seconds, 0.5), target: LINE_TARGET, fov: 60 },
    fade: Math.max(cycleFade(t, DURATION), cutFade(t, MAIN_TIMES.cut)),
    hostVisible: hostVisibleAt(t),
  }
}

export const communion: Choreography = {
  id: 'comunhao',
  duration: DURATION,
  staticTime: MAIN.receive - 0.3,
  cast: ['faithful', 'woman', 'priest'],
  frame: frameAt,
  caption: (seconds) => captionAt(CAPTIONS, wrap(seconds, DURATION)),
}
