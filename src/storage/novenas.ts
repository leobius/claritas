import { novenaLength } from '../novenas/length'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export interface NovenaProgress {
  readonly prayerId: string
  readonly startDate: string
  readonly prayedOn?: string
}

const KEY = 'novenas'
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 86_400_000
const DAYS_TO_GIVE_THANKS = 1

function toUtc(key: string): number {
  const [year, month, day] = key.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

export function parseNovenas(raw: unknown): readonly NovenaProgress[] {
  if (!Array.isArray(raw)) return []
  const items = raw.flatMap((item): NovenaProgress[] =>
    isRecord(item) && typeof item.prayerId === 'string' && item.prayerId.length > 0 && typeof item.startDate === 'string' && DATE_KEY.test(item.startDate)
      ? [{ prayerId: item.prayerId, startDate: item.startDate, ...(typeof item.prayedOn === 'string' && DATE_KEY.test(item.prayedOn) ? { prayedOn: item.prayedOn } : {}) }]
      : [],
  )
  return items.filter((item, index) => items.findIndex((other) => other.prayerId === item.prayerId) === index)
}

export function novenaDay(progress: NovenaProgress, todayKey: string): number {
  return Math.round((toUtc(todayKey) - toUtc(progress.startDate)) / DAY_MS) + 1
}

export function isActive(progress: NovenaProgress, todayKey: string): boolean {
  const day = novenaDay(progress, todayKey)
  return day >= 1 && day <= novenaLength(progress.prayerId)
}

export function isLongOver(progress: NovenaProgress, todayKey: string): boolean {
  return novenaDay(progress, todayKey) > novenaLength(progress.prayerId) + DAYS_TO_GIVE_THANKS
}

export function visibleNovenas(items: readonly NovenaProgress[], todayKey: string): readonly NovenaProgress[] {
  return items.filter((item) => novenaDay(item, todayKey) >= 1 && !isLongOver(item, todayKey))
}

export function novenaFor(items: readonly NovenaProgress[], prayerId: string): NovenaProgress | undefined {
  return items.find((item) => item.prayerId === prayerId)
}

export function startNovena(items: readonly NovenaProgress[], prayerId: string, todayKey: string): readonly NovenaProgress[] {
  return [{ prayerId, startDate: todayKey }, ...items.filter((item) => item.prayerId !== prayerId)]
}

export function markPrayed(items: readonly NovenaProgress[], prayerId: string, todayKey: string): readonly NovenaProgress[] {
  return items.map((item) => (item.prayerId === prayerId ? { ...item, prayedOn: todayKey } : item))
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
