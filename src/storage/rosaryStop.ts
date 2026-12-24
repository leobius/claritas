import { ROSARY_MYSTERIES } from '../prayers'
import type { RosaryMysterySet } from '../prayers/types'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type StopId = RosaryMysterySet['id'] | 'via-sacra' | 'via-sacra-curta'

export interface RosaryStop {
  readonly conjunto: StopId
  readonly passo: number
  readonly em: number
}

export const STOP_HOURS = 6

const KEY = 'terco-parado'
const HOUR_MS = 3_600_000
const STOP_IDS: readonly StopId[] = [...ROSARY_MYSTERIES.map(({ id }) => id), 'via-sacra', 'via-sacra-curta']

export function reachPrayer(conjunto: StopId, passo: number, total: number, now: number): RosaryStop | null {
  return passo > 0 && passo < total - 1 ? { conjunto, passo, em: now } : null
}

export function recentStop(stop: RosaryStop | null, now: number): RosaryStop | null {
  if (!stop) return null
  const age = now - stop.em
  return age >= 0 && age <= STOP_HOURS * HOUR_MS ? stop : null
}

export function parseRosaryStop(raw: unknown): RosaryStop | null {
  if (!isRecord(raw)) return null
  const conjunto = STOP_IDS.find((id) => id === raw.conjunto)
  const { passo, em } = raw
  if (!conjunto || typeof passo !== 'number' || !Number.isInteger(passo) || passo < 1) return null
  return typeof em === 'number' && Number.isFinite(em) ? { conjunto, passo, em } : null
}

export function loadRosaryStop(store: KeyValueStore | undefined = browserStore()): RosaryStop | null {
  return parseRosaryStop(readJson(store, KEY))
}

export function persistRosaryStop(stop: RosaryStop | null, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, stop)
}
