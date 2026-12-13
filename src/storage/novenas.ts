import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export const NOVENA_DAYS = 9

export interface NovenaProgress {
  readonly prayerId: string
  readonly startDate: string
}

const KEY = 'novenas'
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 86_400_000

function toUtc(key: string): number {
  const [year, month, day] = key.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

export function parseNovenas(raw: unknown): readonly NovenaProgress[] {
  if (!Array.isArray(raw)) return []
  const items = raw.flatMap((item): NovenaProgress[] =>
    isRecord(item) && typeof item.prayerId === 'string' && item.prayerId.length > 0 && typeof item.startDate === 'string' && DATE_KEY.test(item.startDate)
      ? [{ prayerId: item.prayerId, startDate: item.startDate }]
      : [],
  )
  return items.filter((item, index) => items.findIndex((other) => other.prayerId === item.prayerId) === index)
}

export function novenaDay(progress: NovenaProgress, todayKey: string): number {
  return Math.round((toUtc(todayKey) - toUtc(progress.startDate)) / DAY_MS) + 1
}

export function isActive(progress: NovenaProgress, todayKey: string): boolean {
  const day = novenaDay(progress, todayKey)
  return day >= 1 && day <= NOVENA_DAYS
}

/** As novenas em curso e, por um dia, as que acabaram de terminar, para a conclusão não passar em branco. */
export function visibleNovenas(items: readonly NovenaProgress[], todayKey: string): readonly NovenaProgress[] {
  return items.filter((item) => {
    const day = novenaDay(item, todayKey)
    return day >= 1 && day <= NOVENA_DAYS + 1
  })
}

export function novenaFor(items: readonly NovenaProgress[], prayerId: string): NovenaProgress | undefined {
  return items.find((item) => item.prayerId === prayerId)
}

export function startNovena(items: readonly NovenaProgress[], prayerId: string, todayKey: string): readonly NovenaProgress[] {
  return [{ prayerId, startDate: todayKey }, ...items.filter((item) => item.prayerId !== prayerId)]
}

export function stopNovena(items: readonly NovenaProgress[], prayerId: string): readonly NovenaProgress[] {
  return items.filter((item) => item.prayerId !== prayerId)
}

export function loadNovenas(store: KeyValueStore | undefined = browserStore()): readonly NovenaProgress[] {
  return parseNovenas(readJson(store, KEY))
}

export function persistNovenas(items: readonly NovenaProgress[], store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, items)
}
