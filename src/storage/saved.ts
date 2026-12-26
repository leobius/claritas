import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type SavedType = 'oracao' | 'salmo' | 'santo' | 'passagem' | 'catecismo'

export interface SavedItem {
  readonly type: SavedType
  readonly id: string
  readonly savedAt: string
}

const KEY = 'salvos'
const TYPES: readonly SavedType[] = ['oracao', 'salmo', 'santo', 'passagem', 'catecismo']

function isSavedType(value: unknown): value is SavedType {
  return typeof value === 'string' && (TYPES as readonly string[]).includes(value)
}

function parseItem(raw: unknown): SavedItem[] {
  if (!isRecord(raw) || !isSavedType(raw.type) || typeof raw.id !== 'string' || raw.id.length === 0) return []
  const savedAt = typeof raw.savedAt === 'string' && !Number.isNaN(Date.parse(raw.savedAt)) ? raw.savedAt : new Date(0).toISOString()
  return [{ type: raw.type, id: raw.id, savedAt }]
}

export function parseSaved(raw: unknown): readonly SavedItem[] {
  if (!Array.isArray(raw)) return []
  const items = raw.flatMap(parseItem)
  return items.filter(
    (item, index) => items.findIndex((other) => other.type === item.type && other.id === item.id) === index,
  )
}

export function isSaved(items: readonly SavedItem[], type: SavedType, id: string): boolean {
  return items.some((item) => item.type === type && item.id === id)
}

export function toggleSaved(items: readonly SavedItem[], type: SavedType, id: string, now: Date = new Date()): readonly SavedItem[] {
  if (isSaved(items, type, id)) return items.filter((item) => !(item.type === type && item.id === id))
  return [{ type, id, savedAt: now.toISOString() }, ...items]
}

export function savedOfType(items: readonly SavedItem[], type: SavedType): readonly SavedItem[] {
  return items.filter((item) => item.type === type)
}

export function loadSaved(store: KeyValueStore | undefined = browserStore()): readonly SavedItem[] {
  return parseSaved(readJson(store, KEY))
}

export function persistSaved(items: readonly SavedItem[], store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, items)
}
