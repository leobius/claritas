import { ANKLE_HEIGHT, STAND_HIP, makeBody, mixVec, prayingHand, vec, type BodyPose } from './body'
import { cutFade, cycleFade, shotAt, type Choreography, type Frame, type Move } from './choreography'
import { AMBO_BOOK } from './mass/priest'
import { easeInOut, wrap } from './motion'
import { PLATFORM } from './church/measures'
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

const SPOT = { x: 0, z: 2.42 } as const
const TURN = 0.62

function priestAt(local: number): BodyPose {
  const open = easeInOut((local - 0.7) / 0.8) - easeInOut((local - 3.7) / 0.6)
  const hand = (side: 1 | -1) => mixVec(prayingHand(side), vec(side * 0.42, 0.36, 0.22), open)
  return makeBody({
    origin: SPOT,
    yaw: Math.PI + TURN * Math.sin((local / CHAPTER - 0.5) * Math.PI),
    along: 0,
    hipY: STAND_HIP + PLATFORM,
    headPitch: 0.05,
    leftAnkle: { z: 0, y: ANKLE_HEIGHT + PLATFORM },
    rightAnkle: { z: 0, y: ANKLE_HEIGHT + PLATFORM },
    leftHand: hand(1),
    rightHand: hand(-1),
  })
}

const VIEW: Move = {
  from: { position: vec(0.5, 1.45, -0.75), target: vec(0, 1.26, 2.42), fov: 42 },
  to: { position: vec(-0.5, 1.5, -0.65), target: vec(0, 1.28, 2.42), fov: 42 },
}

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  const index = colorIndexAt(t)
  const start = index * CHAPTER
  return {
    actors: [priestAt(t - start)],
    items: [AMBO_BOOK],
    shot: shotAt(VIEW, 0.5 + 0.5 * Math.sin(seconds * 0.22)),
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
