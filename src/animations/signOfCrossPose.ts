import { CROSS_BELLY, SPINE_BASE, STAND_HIP, mixVec, prayingHand, standing, vec, type BodyPose, type Vec3 } from './body'
import { PRAYING, assemblyAt, neighborsOf } from './assembly'
import { cycleFade, drift, shotAt, type Choreography, type Frame, type Move as CameraMove, type Trail } from './choreography'
import { captionAt, easeInOut, sampleKeys, wrap } from './motion'
import { KNEEL } from './pewPoses'

export const DURATION = 10
const SPOT = -0.9

export const TOUCH = {
  forehead: vec(0, 0.655, 0.115),
  belly: CROSS_BELLY,
  leftShoulder: vec(0.16, 0.37, 0.09),
  rightShoulder: vec(-0.16, 0.37, 0.09),
} as const

const JOINED = prayingHand(-1)
const LEFT_REST = vec(-0.02, 0.13, 0.16)

interface Move {
  readonly start: number
  readonly end: number
  readonly to: Vec3
}

const PATH: readonly Move[] = [
  { start: 0.9, end: 1.6, to: TOUCH.forehead },
  { start: 2.4, end: 3.1, to: TOUCH.belly },
  { start: 3.9, end: 4.5, to: TOUCH.leftShoulder },
  { start: 5.2, end: 5.8, to: TOUCH.rightShoulder },
  { start: 6.5, end: 7.3, to: JOINED },
]

export const HOLDS = { forehead: 2.0, belly: 3.5, leftShoulder: 4.85, rightShoulder: 6.1, amen: 8.2 } as const

const ARC = 0.07

export function rightHandAt(t: number): Vec3 {
  let from = JOINED
  for (const move of PATH) {
    if (t < move.start) return from
    if (t <= move.end) {
      const u = (t - move.start) / (move.end - move.start)
      const p = mixVec(from, move.to, easeInOut(u))
      return vec(p.x, p.y, p.z + ARC * Math.sin(Math.PI * u))
    }
    from = move.to
  }
  return from
}

function leftHandAt(t: number): Vec3 {
  const rest = easeInOut((t - 0.6) / 0.6) - easeInOut((t - 6.5) / 0.8)
  return mixVec(prayingHand(1), LEFT_REST, rest)
}

const CAPTIONS = [
  { from: 0, text: '' },
  { from: 1.0, text: 'Em nome do Pai' },
  { from: 2.5, text: 'e do Filho' },
  { from: 4.0, text: 'e do Espírito' },
  { from: 5.3, text: 'Santo.' },
  { from: 6.6, text: 'Amém.' },
  { from: 9.0, text: '' },
]

export function bodyAt(seconds: number): BodyPose {
  const t = wrap(seconds, DURATION)
  return standing(SPOT, {
    leftHand: leftHandAt(t),
    rightHand: rightHandAt(t),
    headPitch: sampleKeys(
      [
        [6.4, 0.04],
        [7.2, 0.2],
        [8.6, 0.2],
        [9.3, 0.04],
      ],
      t,
    ),
    headYaw: 0,
  })
}

const VIEW: CameraMove = {
  from: { position: vec(0.62, 1.6, SPOT + 1.75), target: vec(-0.02, 1.33, SPOT), fov: 42 },
  to: { position: vec(0.4, 1.5, SPOT + 1.5), target: vec(-0.01, 1.35, SPOT), fov: 40 },
}
const BARS = [
  { from: 2.4, to: 3.1, start: TOUCH.forehead, end: vec(0, 0.09, 0.2) },
  { from: 5.2, to: 5.8, start: vec(0.21, 0.37, 0.15), end: vec(-0.21, 0.37, 0.15) },
] as const
const SPARKS_PER_BAR = 90
const LIGHT_FADE = [7.6, 9.2] as const
const IN_FRONT = 0.04

export function trailAt(t: number): Trail {
  const base = STAND_HIP + SPINE_BASE
  const points = BARS.flatMap(({ from, to, start, end }) => {
    const drawn = Math.floor(SPARKS_PER_BAR * easeInOut((t - from) / (to - from)))
    return Array.from({ length: drawn }, (_, i) => {
      const p = mixVec(start, end, i / (SPARKS_PER_BAR - 1))
      return vec(p.x, p.y + base, SPOT + p.z + IN_FRONT)
    })
  })
  return { points, glow: 1 - easeInOut((t - LIGHT_FADE[0]) / (LIGHT_FADE[1] - LIGHT_FADE[0])) }
}

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  const shot = shotAt(VIEW, t / DURATION)
  return {
    actors: [bodyAt(t)],
    assembly: assemblyAt(PRAYING, KNEEL, KNEEL, 1, 1),
    shot: { ...shot, position: drift(shot.position, seconds, 0.12) },
    trail: trailAt(t),
    fade: cycleFade(t, DURATION),
  }
}

export const signOfCross: Choreography = {
  id: 'sinal-da-cruz',
  duration: DURATION,
  staticTime: HOLDS.rightShoulder,
  cast: ['faithful'],
  assembly: neighborsOf(PRAYING),
  frame: frameAt,
  caption: (seconds) => captionAt(CAPTIONS, wrap(seconds, DURATION)),
}
