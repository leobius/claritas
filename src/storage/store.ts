export interface KeyValueStore {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

export const PREFIX = 'missario:'

export function browserStore(): KeyValueStore | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage
  } catch {
    return undefined
  }
}

function readRaw(store: KeyValueStore, key: string): string | null {
  try {
    return store.getItem(PREFIX + key)
  } catch {
    return null
  }
}

function parseText(raw: string): { readonly ok: boolean; readonly value?: unknown } {
  try {
    return { ok: true, value: JSON.parse(raw) }
  } catch {
    return { ok: false }
  }
}

const DAMAGED_KEY = 'danificado'

export type DamagedTexts = Readonly<Record<string, string>>

export function readDamaged(store: KeyValueStore | undefined = browserStore()): DamagedTexts {
  const raw = store && readRaw(store, DAMAGED_KEY)
  const { value } = raw ? parseText(raw) : {}
  return isRecord(value) ? Object.fromEntries(Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === 'string')) : {}
}

function keepDamaged(store: KeyValueStore, key: string, raw: string): void {
  const kept = readDamaged(store)
  if (kept[key]?.includes(raw)) return
  writeJson(store, DAMAGED_KEY, { ...kept, [key]: kept[key] ? `${kept[key]}\n${raw}` : raw })
}

export function readJson(store: KeyValueStore | undefined, key: string): unknown {
  const raw = store && readRaw(store, key)
  if (!store || !raw) return undefined
  const { ok, value } = parseText(raw)
  if (!ok) keepDamaged(store, key, raw)
  return value
}

export function writeJson(store: KeyValueStore | undefined, key: string, value: unknown): boolean {
  if (!store) return false
  try {
    store.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function memoryStore(initial: Readonly<Record<string, string>> = {}): KeyValueStore {
  const data = new Map(Object.entries(initial))
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value)
    },
    removeItem: (key) => {
      data.delete(key)
    },
  }
}

export function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
