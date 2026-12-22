import type { BodyPose } from './body'
import type { Neighbor, NeighborPose } from './choreography'
import { clamp } from './motion'
import { KNEELER_TOP, SIT, bodyInPew, mixPosture, type HandOverride, type Posture } from './pewPoses'

interface Seat extends Neighbor {
  readonly x: number
  readonly row: number
  readonly delay: number
}

const seat = (who: Neighbor['who'], style: Neighbor['style'], x: number, row: number, delay: number, scale = 1): Seat => ({ who, style, x, row, delay, scale })

const FRONT = -2.35
const SECOND = -3.3
const THIRD = -4.25

export const SEATS: readonly Seat[] = [
  seat('mae', 'crowdWoman', -1.82, FRONT, 0.12, 0.96),
  seat('avo', 'crowdMan', 1.05, FRONT, 0.42, 0.98),
  seat('senhora', 'crowdWoman', 1.62, FRONT, 0.34, 0.93),
  seat('jovem', 'crowdMan', -1.02, SECOND, 0.05, 1.02),
  seat('estudante', 'crowdWoman', -1.62, SECOND, 0.2, 0.97),
  seat('pai', 'crowdMan', 0.98, SECOND, 0.16),
  seat('neta', 'crowdWoman', 1.43, SECOND, 0.28, 0.72),
  seat('irma', 'crowdWoman', 1.86, SECOND, 0.1, 0.95),
  seat('amigo', 'crowdMan', -1.32, THIRD, 0.24, 1.01),
]

export const PRAYING: readonly Seat[] = [seat('senhora', 'crowdWoman', 1.35, FRONT, 0, 0.93), seat('amigo', 'crowdMan', -1.5, THIRD, 0, 1.01)]

export const neighborsOf = (seats: readonly Seat[]): readonly Neighbor[] => seats.map(({ who, style, scale }) => ({ who, style, scale }))

function liftOf(posture: Posture, scale: number): number {
  return (1 - scale) * (posture.lap * SIT.hipY + (posture.foot > 0.5 ? KNEELER_TOP * 1.3 : 0))
}

function seated(place: Seat, posture: Posture, override: HandOverride): NeighborPose {
  const body: BodyPose = bodyInPew(posture, place.row / place.scale, place.x / place.scale, override)
  return { body, lift: liftOf(posture, place.scale) }
}

export type NeighborHands = (index: number) => HandOverride

export function assemblyAt(seats: readonly Seat[], from: Posture, to: Posture, seconds: number, length: number, hands: NeighborHands = () => ({}), head = 0): readonly NeighborPose[] {
  return seats.map((place, i) => {
    const progress = clamp(0, 1, (seconds - place.delay) / length)
    const posture = mixPosture(from, to, progress)
    return seated(place, { ...posture, head: posture.head + head }, hands(i))
  })
}
