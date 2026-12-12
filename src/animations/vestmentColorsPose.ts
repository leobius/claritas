import { ANKLE_HEIGHT, STAND_HIP, makeBody, mixVec, prayingHand, vec, type BodyPose } from './body'
import { cutFade, cycleFade, drift, type Choreography, type Frame } from './choreography'
import { easeInOut, wrap } from './motion'
import { PLATFORM } from './sanctuaryModel'
import { VESTMENT_HEX } from './vestments'
import type { LiturgicalColor } from '../liturgy/types'

export const ORDER: readonly LiturgicalColor[] = ['verde', 'roxo', 'branco', 'vermelho', 'rosa', 'preto']
const CAPTION: Readonly<Record<LiturgicalColor, string>> = {
  verde: 'Verde: o Tempo Comum',
  roxo: 'Roxo: o Advento e a Quaresma',
  branco: 'Branco: o Natal, a Páscoa e as festas do Senhor e de Nossa Senhora',
  vermelho: 'Vermelho: a Paixão, Pentecostes e os mártires',
  rosa: 'Rosa: os domingos Gaudete e Laetare',
  preto: 'Preto: as Missas pelos falecidos, onde for costume',
}

export const CHAPTER = 4.8
export const DURATION = CHAPTER * ORDER.length

export function colorIndexAt(seconds: number): number {
  return Math.min(ORDER.length - 1, Math.floor(wrap(seconds, DURATION) / CHAPTER))
}

function priestAt(local: number): BodyPose {
  const open = easeInOut((local - 0.9) / 0.7) - easeInOut((local - 3.6) / 0.6)
  const hand = (side: 1 | -1) => mixVec(prayingHand(side), vec(side * 0.4, 0.4, 0.2), open)
  return makeBody({
    origin: { x: 0, z: 3.95 },
    yaw: Math.PI,
    along: 0,
    hipY: STAND_HIP + PLATFORM,
    headPitch: 0.05,
    leftAnkle: { z: 0, y: ANKLE_HEIGHT + PLATFORM },
    rightAnkle: { z: 0, y: ANKLE_HEIGHT + PLATFORM },
    leftHand: hand(1),
    rightHand: hand(-1),
  })
}

const CAMERA = vec(0.3, 2.2, 2.25)
const TARGET = vec(0, 1.6, 3.95)

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  const index = colorIndexAt(t)
  const start = index * CHAPTER
  return {
    actors: [priestAt(t - start)],
    shot: { position: drift(CAMERA, seconds, 0.3), target: TARGET, fov: 40 },
    fade: Math.max(cycleFade(t, DURATION), cutFade(t, start), cutFade(t, start + CHAPTER)),
    vestment: VESTMENT_HEX[ORDER[index]],
  }
}

export const vestmentColors: Choreography = {
  id: 'cores',
  duration: DURATION,
  staticTime: 2.5,
  cast: ['celebrant'],
  frame: frameAt,
  caption: (seconds) => CAPTION[ORDER[colorIndexAt(seconds)]],
  stillAt: (seconds) => colorIndexAt(seconds) * CHAPTER + 2.5,
  chapters: ORDER.map((_, i) => i * CHAPTER),
}
