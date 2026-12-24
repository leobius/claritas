import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export const MEMORY_MAX = 2000

export type Memories = Readonly<Record<string, string>>

const KEY = 'memorias'
const ID = /^[a-z0-9-]{1,60}$/

export function parseMemories(raw: unknown): Memories {
  if (!isRecord(raw)) return {}
  const entries = Object.entries(raw).filter((entry): entry is [string, string] => ID.test(entry[0]) && typeof entry[1] === 'string' && entry[1].trim() !== '')
  return Object.fromEntries(entries)
}

export function writeMemory(memories: Memories, id: string, text: string): Memories {
  const room = Math.max(MEMORY_MAX, memories[id]?.length ?? 0)
  const others = Object.entries(memories).filter(([key]) => key !== id)
  return Object.fromEntries(text.trim() === '' ? others : [...others, [id, text.slice(0, room)]])
}

export function mergeMemories(current: Memories, incoming: Memories): Memories {
  const merged = Object.entries(incoming).map(([id, text]): [string, string] => {
    const mine = current[id]
    if (!mine || text.includes(mine)) return [id, text]
    return [id, mine.includes(text) ? mine : `${mine}\n\n${text}`]
  })
  return parseMemories({ ...current, ...Object.fromEntries(merged) })
}

export function loadMemories(store: KeyValueStore | undefined = browserStore()): Memories {
  return parseMemories(readJson(store, KEY))
}

export function persistMemories(memories: Memories, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, memories)
}
