import type { RosaryStep } from '../../content/learn/rosaryWalk'

export const DECADES = 5
export const PARTS = DECADES + 2
export const DECADE_PARTS = 3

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

function beadsOf({ titulo }: RosaryStep): DecadeBeads | undefined {
  const [, current, total] = COUNTED.exec(titulo) ?? []
  return current && total ? { current: Number(current), total: Number(total) } : undefined
}

export function rosaryView(walk: readonly RosaryStep[], index: number): RosaryView {
  const step = walk[index]
  const beads = beadsOf(step)
  if (step.misterio !== undefined) return { part: step.misterio + 1, mystery: step.misterio, beads }
  const hasStarted = walk.slice(0, index).some((earlier) => earlier.misterio !== undefined)
  return hasStarted ? { part: PARTS - 1, mystery: DECADES - 1, beads } : { part: 0, mystery: 0, beads }
}

export function stopTitle(walk: readonly RosaryStep[], index: number): string {
  const { misterio } = walk[index]
  const opening = walk.find((step) => step.misterio === misterio)
  if (misterio !== undefined && opening) return opening.titulo
  return rosaryView(walk, index).part === 0 ? 'Começo do terço' : 'Fim do terço'
}

export function placeName({ prayerId, misterio, titulo }: RosaryStep): string {
  if (!prayerId) return ''
  return misterio === undefined ? titulo : `${misterio + 1}º mistério · ${titulo}`
}

export function decadeView(walk: readonly RosaryStep[], index: number): RosaryView {
  const step = walk[index]
  const mystery = walk.find(({ misterio }) => misterio !== undefined)?.misterio ?? 0
  if (step.misterio !== undefined) return { part: 1, mystery, beads: beadsOf(step) }
  return { part: index === 0 ? 0 : DECADE_PARTS - 1, mystery }
}
