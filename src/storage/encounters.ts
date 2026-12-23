import { fromIsoKey, isoKey } from '../liturgy/dates'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export interface MetSaint {
  readonly id: string
  readonly on: string
}

const KEY = 'encontros'
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function isDayKey(value: unknown): value is string {
  if (typeof value !== 'string' || !DAY_PATTERN.test(value)) return false
  const date = fromIsoKey(value)
  return !Number.isNaN(date.getTime()) && isoKey(date) === value
}

function parseItem(raw: unknown): readonly MetSaint[] {
  if (!isRecord(raw) || typeof raw.id !== 'string' || raw.id.length === 0 || !isDayKey(raw.on)) return []
  return [{ id: raw.id, on: raw.on }]
}

export function mergeMet(current: readonly MetSaint[], incoming: readonly MetSaint[]): readonly MetSaint[] {
  const firstDay = new Map<string, string>()
  for (const { id, on } of [...current, ...incoming]) {
    const known = firstDay.get(id)
    if (known === undefined || on < known) firstDay.set(id, on)
  }
  return [...firstDay].map(([id, on]) => ({ id, on }))
}

export function parseMet(raw: unknown): readonly MetSaint[] {
  return Array.isArray(raw) ? mergeMet([], raw.flatMap(parseItem)) : []
}

export function hasMet(items: readonly MetSaint[], id: string): boolean {
  return items.some((item) => item.id === id)
}

export function meetSaint(items: readonly MetSaint[], id: string, on: string): readonly MetSaint[] {
  return hasMet(items, id) ? items : [...items, { id, on }]
}

export function loadMet(store: KeyValueStore | undefined = browserStore()): readonly MetSaint[] {
  return parseMet(readJson(store, KEY))
}

export function persistMet(items: readonly MetSaint[], store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, items)
}
