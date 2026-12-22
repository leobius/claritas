import { ANKLE_HEIGHT, KNEE_RADIUS, SHIN, STAND_HIP, THIGH, makeBody, mixVec, mouthOf, prayingHand, toTorso, vec, type BodyPose, type Vec3 } from './body'
import { SEATS, assemblyAt, neighborsOf } from './assembly'
import { cutFade, cycleFade, drift, shotAt, type Choreography, type Frame, type Move } from './choreography'
import { gait, planWalk, walkAlong, type WalkPlan } from './gait'
import { captionAt, clamp, easeInOut, sampleKeys, wrap } from './motion'
import { MOVES } from './mass/moves'
import { KNEEL, bodyInPew } from './pewPoses'

export const DURATION = 27
export const QUEUE = 0.02
export const RECEIVE = 0.66
export const PRIEST_Z = 1.36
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
const MAIN = routine(-1.35, WOMAN.turnStart + 0.2, true)
export const MAIN_TIMES = { bow: MAIN.bowStart + 0.75, receive: MAIN.receive, cut: MAIN.leave.end - 0.6 } as const
export const WOMAN_TIMES = { receive: WOMAN.receive } as const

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

const PRIEST_REST = vec(-0.05, 0.31, 0.3)
const CUP_REST = vec(0.1, 0.2, 0.29)
const CUP_LOW = vec(0.1, 0.13, 0.31)
const FINGERS_KNEELING = vec(0.012, -0.034, 0.05)
const FINGERS_STANDING = vec(0.012, -0.05, 0.03)
const LEAN = 0.3

function giving(t: number, receive: number): number {
  return clamp(0, 1, easeInOut((t - (receive - 0.9)) / 0.6) - easeInOut((t - (receive + 0.25)) / 0.6))
}

function handToLips(r: Routine, away: Vec3, torsoPitch: number): Vec3 {
  const lips = mouthOf(communicantAt(r, r.receive))
  const fingers = vec(lips.x + away.x, lips.y + away.y, lips.z + away.z)
  return toTorso({ x: 0, z: PRIEST_Z, yaw: Math.PI, hipY: STAND_HIP, torsoPitch }, fingers)
}

const GIVE_STANDING = handToLips(WOMAN, FINGERS_STANDING, 0)
const GIVE_KNEELING = handToLips(MAIN, FINGERS_KNEELING, LEAN)

export function priestAt(t: number): BodyPose {
  const toWoman = giving(t, WOMAN.receive)
  const toMain = giving(t, MAIN.receive)
  const give = toMain > toWoman ? GIVE_KNEELING : GIVE_STANDING
  return makeBody({
    origin: { x: 0, z: PRIEST_Z },
    yaw: Math.PI,
    along: 0,
    hipY: STAND_HIP,
    headPitch: 0.15 + 0.05 * toWoman + 0.25 * toMain,
    torsoPitch: LEAN * toMain,
    leftAnkle: { z: 0, y: 0.07 },
    rightAnkle: { z: 0, y: 0.07 },
    leftHand: mixVec(CUP_REST, CUP_LOW, toMain),
    rightHand: mixVec(PRIEST_REST, give, Math.max(toWoman, toMain)),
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

const LINE_VIEW: Move = {
  from: { position: vec(-2.5, 1.7, -0.7), target: vec(0.05, 1.12, 0.5), fov: 50 },
  to: { position: vec(-2.35, 1.62, -0.1), target: vec(0.05, 1.1, 0.62), fov: 48 },
}
const RECEIVING_VIEW: Move = {
  from: { position: vec(-1.7, 1.4, 0.62), target: vec(0, 1.08, 0.98), fov: 44 },
  to: { position: vec(-1.52, 1.36, 0.82), target: vec(0, 1.08, 1.0), fov: 42 },
}
const CUTS = [
  { from: 0, to: MAIN.step.end - 0.2, move: LINE_VIEW },
  { from: MAIN.step.end - 0.2, to: MAIN.turnStart, move: RECEIVING_VIEW },
  { from: MAIN.turnStart, to: MAIN_TIMES.cut, move: LINE_VIEW },
  { from: MAIN_TIMES.cut, to: DURATION, move: MOVES.recolhimento },
] as const

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  const inPew = t >= MAIN_TIMES.cut
  const cut = CUTS.find((c) => t < c.to) ?? CUTS[CUTS.length - 1]
  const shot = shotAt(cut.move, (t - cut.from) / (cut.to - cut.from))
  return {
    actors: [inPew ? bodyInPew({ ...KNEEL, head: 0.35 }) : communicantAt(MAIN, t), !inPew && t < WOMAN.leave.end ? communicantAt(WOMAN, t) : null, inPew ? null : priestAt(t)],
    assembly: assemblyAt(SEATS, KNEEL, KNEEL, 1, 1),
    shot: { ...shot, position: drift(shot.position, seconds, 0.2) },
    fade: Math.max(cycleFade(t, DURATION), cutFade(t, MAIN_TIMES.cut)),
    hostVisible: hostVisibleAt(t),
  }
}

export const communion: Choreography = {
  id: 'comunhao',
  duration: DURATION,
  staticTime: MAIN.receive - 0.3,
  cast: ['faithful', 'woman', 'priest'],
  assembly: neighborsOf(SEATS),
  frame: frameAt,
  caption: (seconds) => captionAt(CAPTIONS, wrap(seconds, DURATION)),
}
