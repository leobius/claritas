import type { DayReading, ReadingKind } from '../../missal/readings'

type Labels = Readonly<Record<ReadingKind, string>>

export const READING_KINDS: readonly ReadingKind[] = ['primeira', 'salmo', 'segunda', 'evangelho']

export const DAY_LABELS: Labels = { primeira: '1ª leitura', salmo: 'Salmo', segunda: '2ª leitura', evangelho: 'Evangelho' }

export const VIGIL_LABELS: Labels = { primeira: 'Antigo Testamento', salmo: 'Salmos e cânticos', segunda: 'Epístola', evangelho: 'Evangelho' }

const VIGIL_TABS: Labels = { ...VIGIL_LABELS, primeira: 'Leituras', salmo: 'Salmos' }

export function tabLabels(readings: readonly DayReading[]): Labels {
  return readings.filter(({ kind }) => kind === 'primeira').length > 1 ? VIGIL_TABS : DAY_LABELS
}
