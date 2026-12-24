import type { SpecialGestures } from '../storage/specialGestures'
import { activeSpecial, type ActiveSpecial } from './index'

export const CHILD = 'menino'
const NIGHT_HOUR = 18

export const cribKey = ({ special, ano }: ActiveSpecial): string => `${special.id}:${ano}`

/** O Menino só vai para a manjedoura a partir da noite do Natal. */
export function canChildArrive(night: string, todayKey: string, hour: number): boolean {
  return todayKey > night || (todayKey === night && hour >= NIGHT_HOUR)
}

/** Quem coloca o Menino na oração da ceia o encontra também no presépio da casa. */
export function withChildInCrib(gestures: SpecialGestures, todayKey: string, hour: number): SpecialGestures {
  const active = activeSpecial(todayKey)
  const crib = active?.special.partes.flatMap(({ blocos }) => blocos).find((block) => block.tipo === 'presepio')
  if (!active || !crib || !canChildArrive(crib.meninoEm(active.ano), todayKey, hour)) return gestures
  const key = cribKey(active)
  const done = gestures[key] ?? []
  return done.includes(CHILD) ? gestures : { ...gestures, [key]: [...done, CHILD] }
}
