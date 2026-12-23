import { ANKLE_HEIGHT, KNEE_RADIUS, SHIN, SIGN_OF_CROSS, THIGH, makeBody, mixVec, pathAt, prayingHand, vec, type BodyPose, type Vec3 } from './body'
import { cycleFade, drift, shotAt, type Choreography, type Frame, type Move } from './choreography'
import { CONFESSIONAL } from './church/measures'
import { captionAt, easeInOut, wrap } from './motion'
import { VESTMENT_HEX } from './vestments'

export const DURATION = 28
export const TIMES = { cross: 1.2, begin: 5.6, sins: 9.0, counsel: 12.6, contrition: 16.2, absolution: 19.8, absolutionCross: 22.4, thanks: 24.6 } as const

const KNEE_Y = CONFESSIONAL.kneelerTop + KNEE_RADIUS
const DROP = 0.12

function penitentAt(t: number): BodyPose {
  const crossStart = TIMES.cross - 0.3
  const finalCross = TIMES.absolutionCross
  const contrite = easeInOut((t - TIMES.contrition) / 0.8) - easeInOut((t - TIMES.absolution) / 0.8)
  const bowed = 0.25 + 0.2 * contrite + 0.1 * easeInOut((t - TIMES.sins) / 0.6)
  let right: Vec3 = prayingHand(-1)
  if (t < crossStart + 4.6) right = pathAt(SIGN_OF_CROSS, t - crossStart)
  else if (t > finalCross && t < finalCross + 4.6) right = pathAt(SIGN_OF_CROSS, t - finalCross)
  const crossing = (t > crossStart && t < crossStart + 4.4) || (t > finalCross && t < finalCross + 4.4)
  const ankle = { z: 0.03 - SHIN * Math.cos(DROP), y: Math.max(ANKLE_HEIGHT, KNEE_Y - SHIN * Math.sin(DROP)) }
  return makeBody({
    origin: CONFESSIONAL.penitent,
    yaw: Math.PI / 2,
    along: 0,
    hipY: KNEE_Y + Math.sqrt(THIGH * THIGH - 0.03 * 0.03),
    torsoPitch: 0.1,
    headPitch: crossing ? 0.12 : bowed,
    leftAnkle: ankle,
    rightAnkle: ankle,
    leftFoot: 1,
    rightFoot: 1,
    leftHand: crossing ? vec(0.02, 0.13, 0.16) : prayingHand(1),
    rightHand: right,
  })
}

const PRIEST_REST_R = vec(-0.12, 0.05, 0.3)
const PRIEST_REST_L = vec(0.12, 0.05, 0.3)
const ABSOLVE = vec(-0.08, 0.42, 0.42)

function priestRightHand(t: number): Vec3 {
  if (t >= TIMES.counsel && t < TIMES.contrition) {
    const talk = easeInOut((t - TIMES.counsel) / 0.6) - easeInOut((t - TIMES.contrition + 0.6) / 0.6)
    return mixVec(PRIEST_REST_R, vec(-0.22 + 0.04 * Math.sin(t * 2.4), 0.22, 0.38), talk)
  }
  if (t >= TIMES.absolution && t < TIMES.thanks) {
    const lift = easeInOut((t - TIMES.absolution) / 0.7)
    if (t < TIMES.absolutionCross) return mixVec(PRIEST_REST_R, ABSOLVE, lift)
    return pathAt(
      [
        [TIMES.absolutionCross, ABSOLVE],
        [TIMES.absolutionCross + 0.5, vec(-0.08, 0.58, 0.42)],
        [TIMES.absolutionCross + 1.0, vec(-0.08, 0.2, 0.44)],
        [TIMES.absolutionCross + 1.4, vec(0.1, 0.38, 0.44)],
        [TIMES.absolutionCross + 1.8, vec(-0.26, 0.38, 0.44)],
        [TIMES.thanks, PRIEST_REST_R],
      ],
      t,
    )
  }
  return PRIEST_REST_R
}

function priestAt(t: number): BodyPose {
  const seat = CONFESSIONAL.seatTop + 0.08
  const listening = t > TIMES.begin && t < TIMES.counsel
  return makeBody({
    origin: CONFESSIONAL.priest,
    yaw: -Math.PI / 2,
    along: 0,
    hipY: seat,
    torsoPitch: listening ? 0.12 : 0.04,
    headPitch: listening ? 0.25 : 0.08,
    headYaw: listening ? 0.25 : 0.1,
    leftAnkle: { z: 0.4, y: ANKLE_HEIGHT },
    rightAnkle: { z: 0.4, y: ANKLE_HEIGHT },
    leftHand: PRIEST_REST_L,
    rightHand: priestRightHand(t),
  })
}

const CAPTIONS = [
  { from: 0, text: 'Ajoelhe-se e faça o sinal da cruz' },
  { from: TIMES.begin, text: '“Abençoe-me, padre, porque pequei. A minha última confissão foi há…”' },
  { from: TIMES.sins, text: 'Diga os seus pecados com simplicidade, começando pelos mais graves' },
  { from: TIMES.counsel, text: 'Ouça o conselho e a penitência' },
  { from: TIMES.contrition, text: 'Reze o ato de contrição' },
  { from: TIMES.absolution, text: 'O padre estende a mão e dá a absolvição' },
  { from: TIMES.absolutionCross, text: '“…em nome do Pai, e do Filho e do Espírito Santo.” — “Amém.”' },
  { from: TIMES.thanks, text: '“Dai graças ao Senhor, porque Ele é bom.” — “Porque a sua misericórdia é eterna.”' },
]

const WIDE: Move = {
  from: { position: vec(0.1, 1.72, -3.9), target: vec(1.5, 1.12, -0.9), fov: 44 },
  to: { position: vec(0.3, 1.62, -3.45), target: vec(1.5, 1.05, -0.9), fov: 43 },
}
const PENITENT_VIEW: Move = {
  from: { position: vec(0.86, 1.46, -2.75), target: vec(1.06, 1.04, -0.9), fov: 40 },
  to: { position: vec(1.0, 1.4, -2.5), target: vec(1.06, 1.04, -0.9), fov: 40 },
}
const PRIEST_VIEW: Move = {
  from: { position: vec(0.95, 1.42, -2.55), target: vec(1.78, 1.02, -0.9), fov: 42 },
  to: { position: vec(0.88, 1.36, -2.3), target: vec(1.74, 1.02, -0.9), fov: 41 },
}
const CUTS = [
  { from: 0, to: TIMES.begin, move: WIDE },
  { from: TIMES.begin, to: TIMES.counsel, move: PENITENT_VIEW },
  { from: TIMES.counsel, to: TIMES.contrition, move: PRIEST_VIEW },
  { from: TIMES.contrition, to: TIMES.absolution, move: PENITENT_VIEW },
  { from: TIMES.absolution, to: TIMES.thanks, move: PRIEST_VIEW },
  { from: TIMES.thanks, to: DURATION, move: WIDE },
] as const

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  const cut = CUTS.find((c) => t < c.to) ?? CUTS[CUTS.length - 1]
  const shot = shotAt(cut.move, (t - cut.from) / (cut.to - cut.from))
  return {
    actors: [penitentAt(t), priestAt(t)],
    shot: { ...shot, position: drift(shot.position, seconds, 0.12) },
    fade: cycleFade(t, DURATION),
    stole: VESTMENT_HEX.roxo,
  }
}

export const confession: Choreography = {
  id: 'confissao',
  duration: DURATION,
  staticTime: TIMES.absolution + 1.5,
  cast: ['faithful', 'confessor'],
  looks: { 1: 'confessor' },
  frame: frameAt,
  caption: (seconds) => captionAt(CAPTIONS, wrap(seconds, DURATION)),
  props: ['confessional'],
}
