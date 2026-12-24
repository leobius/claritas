import { ROSARY_MYSTERIES } from '../prayers'
import type { RosaryMysterySet } from '../prayers/types'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export interface RosaryStop {
  readonly conjunto: RosaryMysterySet['id']
  readonly passo: number
  readonly em: number
}

export const STOP_HOURS = 6

const KEY = 'terco-parado'
const HOUR_MS = 3_600_000

export function reachPrayer(conjunto: RosaryMysterySet['id'], passo: number, total: number, now: number): RosaryStop | null {
  return passo > 0 && passo < total - 1 ? { conjunto, passo, em: now } : null
}

export function recentStop(stop: RosaryStop | null, now: number): RosaryStop | null {
  if (!stop) return null
  const age = now - stop.em
  return age >= 0 && age <= STOP_HOURS * HOUR_MS ? stop : null
}

export function parseRosaryStop(raw: unknown): RosaryStop | null {
  if (!isRecord(raw)) return null
  const set = ROSARY_MYSTERIES.find(({ id }) => id === raw.conjunto)
  const { passo, em } = raw
  if (!set || typeof passo !== 'number' || !Number.isInteger(passo) || passo < 1) return null
  return typeof em === 'number' && Number.isFinite(em) ? { conjunto: set.id, passo, em } : null
}

export function loadRosaryStop(store: KeyValueStore | undefined = browserStore()): RosaryStop | null {
  return parseRosaryStop(readJson(store, KEY))
}

export function persistRosaryStop(stop: RosaryStop | null, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, stop)
}
