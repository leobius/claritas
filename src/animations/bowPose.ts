import { ANKLE_HEIGHT, STAND_HIP, makeBody, prayingHand, vec, type BodyPose } from './body'
import { PRAYING, assemblyAt, neighborsOf } from './assembly'
import { cycleFade, drift, shotAt, type Choreography, type Frame, type Move } from './choreography'
import { captionAt, sampleKeys, wrap, type Keys } from './motion'
import { KNEEL } from './pewPoses'

export const DURATION = 12
export const DEEP_TIME = 3.2
export const HEAD_TIME = 8.2
const SPOT = 0.05
export const DEEP_BOW = 1.05

const TORSO: Keys = [
  [1.2, 0],
  [2.4, DEEP_BOW],
  [4.2, DEEP_BOW],
  [5.4, 0],
]
const HIP_BACK: Keys = [
  [1.2, 0],
  [2.4, -0.09],
  [4.2, -0.09],
  [5.4, 0],
]
const HEAD: Keys = [
  [1.2, 0],
  [2.4, 0.25],
  [4.2, 0.25],
  [5.4, 0],
  [7.4, 0],
  [7.9, 0.5],
  [8.8, 0.5],
  [9.5, 0],
]

const CAPTIONS = [
  { from: 0, text: 'Inclinação profunda: o corpo se curva a partir da cintura' },
  { from: 2.4, text: 'É o gesto de quem não pode dobrar o joelho diante do sacrário' },
  { from: 5.8, text: '“…e bendito é o fruto do vosso ventre, Jesus.”' },
  { from: 7.5, text: 'Ao nome de Jesus, inclina-se a cabeça' },
]

export function bodyAt(seconds: number): BodyPose {
  const t = wrap(seconds, DURATION)
  const back = sampleKeys(HIP_BACK, t)
  return makeBody({
    along: SPOT + back,
    hipY: STAND_HIP - Math.abs(back) * 0.12,
    torsoPitch: sampleKeys(TORSO, t),
    headPitch: sampleKeys(HEAD, t),
    leftAnkle: { z: SPOT, y: ANKLE_HEIGHT },
    rightAnkle: { z: SPOT, y: ANKLE_HEIGHT },
    leftHand: prayingHand(1),
    rightHand: prayingHand(-1),
  })
}

const HEAD_CUT = 5.7
const DEEP_VIEW: Move = {
  from: { position: vec(-2.55, 1.35, -1.75), target: vec(0.15, 0.95, 0.35), fov: 48 },
  to: { position: vec(-2.3, 1.3, -1.45), target: vec(0.15, 0.92, 0.4), fov: 46 },
}
const HEAD_VIEW: Move = {
  from: { position: vec(-1.35, 1.6, 0.95), target: vec(0.02, 1.4, 0.05), fov: 40 },
  to: { position: vec(-1.2, 1.58, 1.0), target: vec(0.02, 1.42, 0.05), fov: 38 },
}

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  const shot = t < HEAD_CUT ? shotAt(DEEP_VIEW, t / HEAD_CUT) : shotAt(HEAD_VIEW, (t - HEAD_CUT) / (DURATION - HEAD_CUT))
  return {
    actors: [bodyAt(t)],
    assembly: assemblyAt(PRAYING, KNEEL, KNEEL, 1, 1),
    shot: { ...shot, position: drift(shot.position, seconds, 0.2) },
    fade: cycleFade(t, DURATION),
  }
}

export const bows: Choreography = {
  id: 'inclinacao',
  duration: DURATION,
  staticTime: DEEP_TIME,
  cast: ['faithful'],
  assembly: neighborsOf(PRAYING),
  frame: frameAt,
  caption: (seconds) => captionAt(CAPTIONS, wrap(seconds, DURATION)),
}
