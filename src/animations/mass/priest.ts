import { ANKLE_HEIGHT, KNEE_RADIUS, SHIN, SPINE_BASE, STAND_HIP, THIGH, makeBody, mixVec, pathAt, prayingHand, vec, type BodyPose, type Vec3 } from '../body'
import type { Glow, Item } from '../choreography'
import { ALTAR_TOP, PLATFORM } from '../church/measures'
import { gait, planWalk, walkAlong, type WalkPlan } from '../gait'
import { easeInOut } from '../motion'
import type { Gesture, Spot } from './stages'

export const SPOTS: Readonly<Record<Spot, { readonly x: number; readonly z: number }>> = {
  altar: { x: 0, z: 3.95 },
  cadeira: { x: 1.76, z: 2.5 },
  ambao: { x: -1.76, z: 3.16 },
}

export interface Arms {
  readonly left: Vec3
  readonly right: Vec3
  readonly torso?: number
  readonly head?: number
}

export const JOINED: Arms = { left: prayingHand(1), right: prayingHand(-1), head: 0.08 }
export const BOOK: Arms = { left: vec(0.17, 0.08, 0.36), right: vec(-0.17, 0.08, 0.36), head: 0.32 }
const ORANS: Arms = { left: vec(0.42, 0.42, 0.2), right: vec(-0.42, 0.42, 0.2), head: 0.02 }
const GREETING: Arms = { left: vec(0.46, 0.3, 0.26), right: vec(-0.46, 0.3, 0.26) }
const ON_LAP: Arms = { left: vec(0.13, 0.02, 0.33), right: vec(-0.13, 0.02, 0.33), head: 0.06 }
const HOLDING_CROSS: Arms = { left: vec(0.03, 0.2, 0.3), right: vec(-0.03, 0.42, 0.3) }
const LOW = 0.24

const rise = (t: number, up: readonly [number, number], down: readonly [number, number]) => easeInOut((t - up[0]) / (up[1] - up[0])) - easeInOut((t - down[0]) / (down[1] - down[0]))

export const liftAt = (local: number) => rise(local, [1.2, 2.5], [4.9, 6])

const BREAK_AT = 1.8
const apartAt = (local: number) => easeInOut((local - BREAK_AT) / 0.8)

const BLESSING = [
  [0.6, vec(-0.12, 0.64, 0.4)],
  [1.5, vec(-0.12, 0.64, 0.4)],
  [2.4, vec(-0.12, 0.16, 0.42)],
  [3.1, vec(0.14, 0.42, 0.42)],
  [3.9, vec(-0.38, 0.42, 0.42)],
  [4.8, prayingHand(-1)],
] as const

function raised(lift: number, spread: number): Arms {
  return { left: vec(spread, LOW + 0.62 * lift, 0.36 - 0.08 * lift), right: vec(-spread, LOW + 0.62 * lift, 0.36 - 0.08 * lift), head: 0.32 - 0.52 * lift }
}

const kiss = (t: number): Arms => {
  const bow = rise(t, [0.6, 1.7], [2.7, 3.8])
  return { left: vec(0.24, 0.12 - 0.12 * bow, 0.34), right: vec(-0.24, 0.12 - 0.12 * bow, 0.34), torso: 0.82 * bow, head: 0.12 + 0.3 * bow }
}

const preach = (t: number): Arms => ({
  left: vec(0.2 + 0.05 * Math.sin(t * 1.3), 0.14 + 0.05 * Math.sin(t * 1.9 + 1), 0.36),
  right: vec(-0.3 - 0.07 * Math.sin(t * 2.1), 0.3 + 0.07 * Math.sin(t * 1.6), 0.36),
  head: 0.05 + 0.05 * Math.sin(t * 0.9),
})

const GESTURES: Readonly<Record<Gesture, (t: number) => Arms>> = {
  juntas: () => JOINED,
  beijo: kiss,
  saudacao: () => GREETING,
  orans: () => ORANS,
  leitura: () => BOOK,
  pregacao: preach,
  oferta: (t) => ({ ...raised(0.2 * rise(t, [0.8, 1.8], [4, 4.8]), 0.09), head: 0.24 }),
  epiclese: () => ({ left: vec(0.1, 0.12, 0.5), right: vec(-0.1, 0.12, 0.5), head: 0.34, torso: 0.12 }),
  elevacao: (t) => raised(liftAt(t), 0.045),
  calice: (t) => raised(liftAt(t), 0.05),
  doxologia: (t) => {
    const lift = easeInOut((t - 0.6) / 1.2)
    return { left: vec(0.17, LOW + 0.34 * lift, 0.36), right: vec(-0.17, LOW + 0.34 * lift, 0.36), head: 0.1 - 0.2 * lift }
  },
  fracao: (t) => {
    const apart = apartAt(t)
    return { left: vec(0.04 + 0.07 * apart, 0.2, 0.4), right: vec(-0.04 - 0.07 * apart, 0.2, 0.4), head: 0.38, torso: 0.06 }
  },
  ostensao: (t) => raised(0.42 * easeInOut((t - 0.5) / 1), 0.05),
  bencao: (t) => ({ left: vec(0.05, 0.22, 0.18), right: pathAt(BLESSING, t) }),
  sentado: () => ON_LAP,
  procissao: () => JOINED,
  chegada: () => JOINED,
  saida: () => JOINED,
}

function blendArms(a: Arms, b: Arms, k: number): Arms {
  return {
    left: mixVec(a.left, b.left, k),
    right: mixVec(a.right, b.right, k),
    torso: (a.torso ?? 0) + ((b.torso ?? 0) - (a.torso ?? 0)) * k,
    head: (a.head ?? 0) + ((b.head ?? 0) - (a.head ?? 0)) * k,
  }
}

export function standAt(x: number, z: number, yaw: number, arms: Arms, floor = PLATFORM): BodyPose {
  return makeBody({
    origin: { x, z },
    yaw,
    along: 0,
    hipY: STAND_HIP + floor,
    torsoPitch: arms.torso ?? 0,
    headPitch: arms.head ?? 0,
    leftAnkle: { z: 0, y: ANKLE_HEIGHT + floor },
    rightAnkle: { z: 0, y: ANKLE_HEIGHT + floor },
    leftHand: arms.left,
    rightHand: arms.right,
  })
}

function seatedPriest(): BodyPose {
  return makeBody({
    origin: { x: 1.85, z: 3.18 },
    yaw: Math.PI,
    along: 0,
    hipY: PLATFORM + 0.57,
    torsoPitch: -0.03,
    headPitch: ON_LAP.head,
    headYaw: -0.35,
    leftAnkle: { z: 0.4, y: PLATFORM + ANKLE_HEIGHT },
    rightAnkle: { z: 0.4, y: PLATFORM + ANKLE_HEIGHT },
    leftHand: ON_LAP.left,
    rightHand: ON_LAP.right,
  })
}

const STEP_SECONDS = 0.82
const ENTRY = planWalk(-6.6, -0.4, -1.6, STEP_SECONDS)
const LEAVING = planWalk(0, 6.2, 0.2, STEP_SECONDS)
const REVERENCE_Z = 0.82
const LEADER_GAP = 1.45

export function walker(plan: WalkPlan, seconds: number, yaw: number, origin: { readonly x: number; readonly z: number }, arms: Arms): BodyPose {
  const along = walkAlong(plan, seconds)
  const step = gait(plan.left, plan.right, along, seconds)
  return makeBody({
    origin,
    yaw,
    along,
    hipY: step.hipY,
    shift: step.shift,
    sway: step.sway * 0.7,
    torsoPitch: 0.02,
    headPitch: arms.head,
    leftAnkle: step.left,
    rightAnkle: step.right,
    leftHand: arms.left,
    rightHand: arms.right,
  })
}

function reverence(t: number): BodyPose {
  const bow = rise(t, [0.5, 1.6], [2.5, 3.6])
  return standAt(0, REVERENCE_Z, 0, { ...JOINED, torso: 0.85 * bow, head: 0.08 + 0.25 * bow }, 0)
}

export function priestAt(gesture: Gesture, spot: Spot, local: number, blend: boolean): BodyPose {
  if (gesture === 'sentado') return seatedPriest()
  if (gesture === 'procissao') return walker(ENTRY, local, 0, { x: 0, z: 0 }, JOINED)
  if (gesture === 'chegada') return reverence(local)
  if (gesture === 'saida') return walker(LEAVING, local, Math.PI, { x: 0, z: 0.5 }, JOINED)
  const arms = GESTURES[gesture](local)
  const { x, z } = SPOTS[spot]
  return standAt(x, z, Math.PI, blend ? blendArms(JOINED, arms, easeInOut(local / 0.8)) : arms)
}

const SERVER_SPOT = { x: 1.42, z: 4.32 } as const

function kneelingServer(): BodyPose {
  const hipY = PLATFORM + KNEE_RADIUS + THIGH
  const ankle = { z: -SHIN * 0.98, y: PLATFORM + ANKLE_HEIGHT }
  return makeBody({
    origin: SERVER_SPOT,
    yaw: -Math.PI / 2,
    along: 0,
    hipY,
    torsoPitch: 0.04,
    headPitch: 0.24,
    leftAnkle: ankle,
    rightAnkle: ankle,
    leftFoot: 1,
    rightFoot: 1,
    leftHand: JOINED.left,
    rightHand: JOINED.right,
  })
}

export function serverAt(gesture: Gesture, kneels: boolean, local: number): { readonly body: BodyPose; readonly cross: boolean } {
  if (gesture === 'procissao') return { body: walker(ENTRY, local, 0, { x: 0, z: LEADER_GAP }, HOLDING_CROSS), cross: true }
  if (gesture === 'chegada') return { body: standAt(-0.85, REVERENCE_Z + 0.05, 0, HOLDING_CROSS, 0), cross: true }
  if (gesture === 'saida') return { body: walker(LEAVING, local, Math.PI, { x: 0, z: 0.5 - LEADER_GAP }, HOLDING_CROSS), cross: true }
  if (kneels) return { body: kneelingServer(), cross: false }
  return { body: standAt(SERVER_SPOT.x, SERVER_SPOT.z, -Math.PI / 2, JOINED), cross: false }
}

const CORPORAL_Z = 3.42
const REST_CHALICE = vec(-0.02, ALTAR_TOP + 0.005, 3.28)
const REST_PATEN = vec(0.02, ALTAR_TOP + 0.007, CORPORAL_Z + 0.08)
const ALTAR_LINEN: readonly Item[] = [
  { name: 'corporal', at: vec(0, ALTAR_TOP, CORPORAL_Z - 0.03) },
  { name: 'missal', at: vec(-0.46, ALTAR_TOP, 3.36), yaw: 0.4 },
]
const chaliceAtRest: Item = { name: 'calice', at: REST_CHALICE }
const patenAtRest: Item = { name: 'patena', at: REST_PATEN }
const PRIEST = 1
export const AMBO_BOOK: Item = { name: 'livro', at: vec(-1.78, ALTAR_TOP + 0.075, 2.77) }
export const PROCESSIONAL: Item = { name: 'cruz', actor: 3, at: vec(0, 0, 0.02) }

export function glowOf(gesture: Gesture, local: number): Glow | undefined {
  if (gesture !== 'elevacao' && gesture !== 'calice' && gesture !== 'ostensao') return undefined
  const lift = gesture === 'ostensao' ? 0.42 * easeInOut((local - 0.5) / 1) : liftAt(local)
  const height = PLATFORM + STAND_HIP + SPINE_BASE + LOW + 0.62 * lift + 0.08
  return { at: vec(0, height, SPOTS.altar.z - 0.4 + 0.08 * lift), amount: gesture === 'ostensao' ? 0.6 * easeInOut((local - 0.5) / 1) : lift }
}

function brokenHost(local: number): readonly Item[] {
  if (local < BREAK_AT) return [{ name: 'hostia', actor: PRIEST, at: vec(0, 0.005, 0.02), yaw: Math.PI }]
  const apart = 0.002 + 0.07 * apartAt(local)
  return [
    { name: 'metadeEsquerda', actor: PRIEST, at: vec(apart, 0.005, 0.02) },
    { name: 'metadeDireita', actor: PRIEST, at: vec(-apart, 0.005, 0.02) },
  ]
}

export function altarItems(gesture: Gesture, local: number): readonly Item[] {
  switch (gesture) {
    case 'oferta':
      return [...ALTAR_LINEN, chaliceAtRest, { name: 'patena', actor: PRIEST, at: vec(0, 0.005, 0.03) }, { name: 'hostia', actor: PRIEST, at: vec(0, 0.018, 0.03) }]
    case 'elevacao':
      return [...ALTAR_LINEN, chaliceAtRest, patenAtRest, { name: 'hostia', actor: PRIEST, at: vec(0, 0.02, 0.01), yaw: Math.PI }]
    case 'calice':
      return [...ALTAR_LINEN, patenAtRest, { name: 'calice', actor: PRIEST, at: vec(0, -0.12, 0.01) }]
    case 'doxologia':
      return [...ALTAR_LINEN, { name: 'calice', actor: PRIEST, at: vec(0.17, -0.12, 0.01) }, { name: 'patena', actor: PRIEST, at: vec(-0.17, 0.02, 0.02) }, { name: 'hostia', actor: PRIEST, at: vec(-0.17, 0.034, 0.02), yaw: Math.PI }]
    case 'fracao':
      return [...ALTAR_LINEN, chaliceAtRest, patenAtRest, ...brokenHost(local)]
    case 'ostensao':
      return [...ALTAR_LINEN, { name: 'calice', actor: PRIEST, at: vec(0, -0.16, 0.01) }, { name: 'hostia', actor: PRIEST, at: vec(0, 0.075, 0.02), yaw: Math.PI }]
    default:
      return [...ALTAR_LINEN, chaliceAtRest, patenAtRest]
  }
}
