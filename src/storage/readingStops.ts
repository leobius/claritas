import { reachPrayer, recentStop, type PrayerStop } from './rosaryStop'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type ReadingKind = 'guiada' | 'encontro' | 'missa' | 'novena'

export type ReadingStops = Readonly<Record<ReadingKind, PrayerStop<string> | null>>

interface Reading {
  readonly id: string
  readonly total: number
}

export const NO_STOPS: ReadingStops = { guiada: null, encontro: null, missa: null, novena: null }

const KEY = 'leitura-parada'

export function keepReading(stops: ReadingStops, kind: ReadingKind, { id, passo, total }: Reading & { readonly passo: number }, now: number): ReadingStops {
  return { ...stops, [kind]: reachPrayer(id, passo, total, now) }
}

export function resumeReading(stops: ReadingStops, kind: ReadingKind, { id, total }: Reading, now: number): number {
  const stop = recentStop(stops[kind], now)
  return stop?.conjunto === id && stop.passo < total - 1 ? stop.passo : 0
}

function parseStop(raw: unknown): PrayerStop<string> | null {
  if (!isRecord(raw)) return null
  const { conjunto, passo, em } = raw
  if (typeof conjunto !== 'string' || typeof passo !== 'number' || !Number.isInteger(passo) || passo < 1) return null
  return typeof em === 'number' && Number.isFinite(em) ? { conjunto, passo, em } : null
}

export function loadReadingStops(store: KeyValueStore | undefined = browserStore()): ReadingStops {
  const raw = readJson(store, KEY)
  return isRecord(raw) ? { guiada: parseStop(raw.guiada), encontro: parseStop(raw.encontro), missa: parseStop(raw.missa), novena: parseStop(raw.novena) } : NO_STOPS
}

export function persistReadingStops(stops: ReadingStops, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, stops)
}
