import { BEADS, type BeadKind, type RosaryStep } from '../content/learn/rosaryWalk'

export interface CordBead {
  readonly kind: BeadKind | 'estacao' | 'simbolo'
  readonly passo: number
}

interface Point {
  readonly x: number
  readonly y: number
}

export const CORD_RADIUS = 260
const BEAD_ANGLE = 0.155

export function cordOf(walk: readonly RosaryStep[]): readonly CordBead[] {
  return walk.flatMap(({ bead }, passo) => (passo > 0 && walk[passo - 1].bead === bead ? [] : [{ kind: BEADS[bead].kind, passo }]))
}

export function beadIndex(cord: readonly CordBead[], passo: number): number {
  return cord.findLastIndex((bead) => bead.passo <= passo)
}

export function hangAt(offset: number): Point {
  const angle = offset * BEAD_ANGLE
  return { x: CORD_RADIUS * Math.sin(angle), y: -CORD_RADIUS * (1 - Math.cos(angle)) || 0 }
}
