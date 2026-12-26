import type { MassReadings } from '../lectionary'
import { passagesOf, type Passage } from './passage'

export type ReadingKind = 'primeira' | 'salmo' | 'segunda' | 'evangelho'

export interface DayReading {
  readonly id: string
  readonly kind: ReadingKind
  readonly order: number
  readonly passages: readonly Passage[]
}

const AND = ' + '
const PSALM_AFTER_EPISTLE = /Resposta depois da epístola: (Sl [^;]+?)\.?$/

function readingsIn(kind: ReadingKind, cell: string | undefined): readonly DayReading[] {
  const parts = (cell?.split(AND) ?? []).map(passagesOf).filter((passages) => passages.length > 0)
  return parts.map((passages, index) => ({ id: parts.length > 1 ? `${kind}-${index + 1}` : kind, kind, order: index + 1, passages }))
}

export function isVigil({ primeira }: MassReadings): boolean {
  return primeira?.includes(AND) ?? false
}

export function dayReadings(readings: MassReadings): readonly DayReading[] {
  const lastPsalm = isVigil(readings) ? PSALM_AFTER_EPISTLE.exec(readings.nota ?? '')?.[1] : undefined
  const first = readingsIn('primeira', readings.primeira)
  const psalms = readingsIn('salmo', [readings.salmo, lastPsalm].filter(Boolean).join(AND))
  const before = first.length > 0 ? first.flatMap((reading, index) => [reading, ...psalms.slice(index, index + 1)]) : psalms
  return [...before, ...readingsIn('segunda', readings.segunda), ...psalms.slice(Math.max(first.length, 1)), ...readingsIn('evangelho', readings.evangelho)]
}
