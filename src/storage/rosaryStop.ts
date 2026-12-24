import { ROSARY_MYSTERIES } from '../prayers'
import type { RosaryMysterySet } from '../prayers/types'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type WayId = 'via-sacra' | 'via-sacra-curta'

export interface PrayerStop<Id extends string> {
  readonly conjunto: Id
  readonly passo: number
  readonly em: number
}

export type RosaryStop = PrayerStop<RosaryMysterySet['id']>
export type WayStop = PrayerStop<WayId>

export const STOP_HOURS = 6

const ROSARY_KEY = 'terco-parado'
const WAY_KEY = 'via-sacra-parada'
const HOUR_MS = 3_600_000
const ROSARY_IDS = ROSARY_MYSTERIES.map(({ id }) => id)
const WAY_IDS: readonly WayId[] = ['via-sacra', 'via-sacra-curta']

export function reachPrayer<Id extends string>(conjunto: Id, passo: number, total: number, now: number): PrayerStop<Id> | null {
  return passo > 0 && passo < total - 1 ? { conjunto, passo, em: now } : null
}

export function recentStop<Id extends string>(stop: PrayerStop<Id> | null, now: number): PrayerStop<Id> | null {
  if (!stop) return null
  const age = now - stop.em
  return age >= 0 && age <= STOP_HOURS * HOUR_MS ? stop : null
}

function parseStop<Id extends string>(raw: unknown, ids: readonly Id[]): PrayerStop<Id> | null {
  if (!isRecord(raw)) return null
  const conjunto = ids.find((id) => id === raw.conjunto)
  const { passo, em } = raw
  if (!conjunto || typeof passo !== 'number' || !Number.isInteger(passo) || passo < 1) return null
  return typeof em === 'number' && Number.isFinite(em) ? { conjunto, passo, em } : null
}

export function loadRosaryStop(store: KeyValueStore | undefined = browserStore()): RosaryStop | null {
  return parseStop(readJson(store, ROSARY_KEY), ROSARY_IDS)
}

export function persistRosaryStop(stop: RosaryStop | null, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, ROSARY_KEY, stop)
}

export function loadWayStop(store: KeyValueStore | undefined = browserStore()): WayStop | null {
  return parseStop(readJson(store, WAY_KEY), WAY_IDS)
}

export function persistWayStop(stop: WayStop | null, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, WAY_KEY, stop)
}
