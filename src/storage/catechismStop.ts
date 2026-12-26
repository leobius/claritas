import { paragraphOf } from '../catechism/units'
import { browserStore, readJson, writeJson, type KeyValueStore } from './store'

const KEY = 'catecismo-parada'

export function parseCatechismStop(raw: unknown): number | null {
  return typeof raw === 'number' ? (paragraphOf(String(raw)) ?? null) : null
}

export function loadCatechismStop(store: KeyValueStore | undefined = browserStore()): number | null {
  return parseCatechismStop(readJson(store, KEY))
}

export function persistCatechismStop(stop: number | null, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, stop)
}
