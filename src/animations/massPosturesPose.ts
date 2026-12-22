import { SEATS, assemblyAt, neighborsOf } from './assembly'
import { cycleFade, drift, shotAt, type Choreography, type Frame, type NeighborPose } from './choreography'
import { MOVES } from './mass/moves'
import { captionAt, wrap } from './motion'
import { GOING_DOWN, KNEEL, RISING, SIT, SITTING_DOWN, STAND, bodyInPew, samplePosture, type PostureKeys } from './pewPoses'

export const DURATION = 16
export const TIMES = { stand: 2, sit: 5.5, kneel: 9.4, standAgain: 13.5 } as const

const KEYS: PostureKeys = [
  [3.0, STAND],
  [3.8, SITTING_DOWN],
  [4.6, SIT],
  [6.9, SIT],
  [7.6, GOING_DOWN],
  [8.5, KNEEL],
  [11.0, KNEEL],
  [11.8, RISING],
  [12.6, STAND],
]

const CAPTIONS = [
  { from: 0, text: 'De pé: na entrada, no Evangelho, no Creio e nas preces' },
  { from: 3.2, text: 'Sentado: nas leituras, no salmo, na homilia e na preparação das oferendas' },
  { from: 7.0, text: 'De joelhos: na consagração, quando o pão e o vinho se tornam o Corpo e o Sangue de Cristo' },
  { from: 11.2, text: 'De pé de novo: no Pai-Nosso e no rito da paz' },
]

const CUTS = [
  { from: 0, to: 2.9, move: MOVES.povo },
  { from: 2.9, to: 7.0, move: MOVES.banco },
  { from: 7.0, to: 11.0, move: MOVES.banco },
  { from: 11.0, to: DURATION, move: MOVES.povo },
] as const

function neighborsAt(t: number): readonly NeighborPose[] {
  return SEATS.flatMap((place) => assemblyAt([place], samplePosture(KEYS, t - place.delay), STAND, -1, 1))
}

export function frameAt(seconds: number): Frame {
  const t = wrap(seconds, DURATION)
  const cut = CUTS.find((c) => t < c.to) ?? CUTS[CUTS.length - 1]
  const shot = shotAt(cut.move, (t - cut.from) / (cut.to - cut.from))
  return {
    actors: [bodyInPew(samplePosture(KEYS, t))],
    assembly: neighborsAt(t),
    shot: { ...shot, position: drift(shot.position, seconds, 0.2) },
    fade: cycleFade(t, DURATION),
  }
}

export const massPostures: Choreography = {
  id: 'posturas',
  duration: DURATION,
  staticTime: TIMES.kneel,
  cast: ['faithful'],
  assembly: neighborsOf(SEATS),
  frame: frameAt,
  caption: (seconds) => captionAt(CAPTIONS, wrap(seconds, DURATION)),
}
