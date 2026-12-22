import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type SpecialGestures = Readonly<Record<string, readonly string[]>>

const KEY = 'especial'

export function parseGestures(raw: unknown): SpecialGestures {
  if (!isRecord(raw)) return {}
  return Object.fromEntries(
    Object.entries(raw).flatMap(([key, ids]): [string, readonly string[]][] =>
      Array.isArray(ids) ? [[key, [...new Set(ids.filter((id): id is string => typeof id === 'string'))]]] : [],
    ),
  )
}

export function toggleGesture(gestures: SpecialGestures, key: string, id: string): SpecialGestures {
  const current = gestures[key] ?? []
  return { ...gestures, [key]: current.includes(id) ? current.filter((item) => item !== id) : [...current, id] }
}

export function loadGestures(store: KeyValueStore | undefined = browserStore()): SpecialGestures {
  return parseGestures(readJson(store, KEY))
}

export function persistGestures(gestures: SpecialGestures, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, gestures)
}
