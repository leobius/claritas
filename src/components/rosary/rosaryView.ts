import type { Touch } from '../../app/presence'
import type { RosaryStep } from '../../content/learn/rosaryWalk'

export const DECADES = 5
export const PARTS = DECADES + 2

export interface DecadeBeads {
  readonly current: number
  readonly total: number
}

export interface RosaryView {
  readonly part: number
  readonly mystery: number
  readonly beads?: DecadeBeads
}

const COUNTED = / (\d+) de (\d+)$/

export function rosaryView(walk: readonly RosaryStep[], index: number): RosaryView {
  const step = walk[index]
  const [, current, total] = COUNTED.exec(step.titulo) ?? []
  const beads = current && total ? { current: Number(current), total: Number(total) } : undefined
  if (step.misterio !== undefined) return { part: step.misterio + 1, mystery: step.misterio, beads }
  const hasStarted = walk.slice(0, index).some((earlier) => earlier.misterio !== undefined)
  return hasStarted ? { part: PARTS - 1, mystery: DECADES - 1, beads } : { part: 0, mystery: 0, beads }
}

export function touchFor(walk: readonly RosaryStep[], index: number): Touch {
  return rosaryView(walk, index).beads ? 'conta' : 'dezena'
}
