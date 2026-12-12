import { ANKLE_HEIGHT, STAND_HIP, makeBody, prayingHand, vec, type BodyPose } from './body'
import { cycleFade, drift, type Choreography, type Frame } from './choreography'
import { captionAt, sampleKeys, wrap, type Keys } from './motion'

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

const CAMERA = vec(-2.75, 1.45, -1.35)
const TARGET = vec(0.2, 0.92, 0.55)

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  return {
    actors: [bodyAt(t)],
    shot: { position: drift(CAMERA, seconds, 0.6), target: TARGET, fov: 48 },
    fade: cycleFade(t, DURATION),
  }
}

export const bows: Choreography = {
  id: 'inclinacao',
  duration: DURATION,
  staticTime: DEEP_TIME,
  cast: ['faithful'],
  frame: frameAt,
  caption: (seconds) => captionAt(CAPTIONS, wrap(seconds, DURATION)),
}
