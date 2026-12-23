import type { IntentionKind } from '../intentions/types'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export interface Intention {
  readonly id: number
  readonly nome: string
  readonly tipo: IntentionKind
  readonly dia?: string
}

export type NewIntention = Omit<Intention, 'id'>

export const INTENTION_NAME_MAX = 40

const KEY = 'pessoas'
const LEAP_YEAR = 2028
const DAY_PATTERN = /^(\d{2})-(\d{2})$/
const KINDS: ReadonlySet<unknown> = new Set<IntentionKind>(['querida', 'longe', 'doente', 'triste', 'briga', 'partiu'])

function isKind(value: unknown): value is IntentionKind {
  return KINDS.has(value)
}

function isDay(value: unknown): value is string {
  const [, month, day] = (typeof value === 'string' && DAY_PATTERN.exec(value)) || []
  if (!month || !day) return false
  const date = new Date(Date.UTC(LEAP_YEAR, Number(month) - 1, Number(day)))
  return date.getUTCMonth() === Number(month) - 1 && date.getUTCDate() === Number(day)
}

function clean({ nome, tipo, dia }: NewIntention): NewIntention {
  const name = nome.trim().slice(0, INTENTION_NAME_MAX)
  return isDay(dia) ? { nome: name, tipo, dia } : { nome: name, tipo }
}

function parseItem(raw: unknown): readonly Intention[] {
  if (!isRecord(raw) || !Number.isInteger(raw.id) || typeof raw.nome !== 'string' || !isKind(raw.tipo)) return []
  const item = clean({ nome: raw.nome, tipo: raw.tipo, dia: typeof raw.dia === 'string' ? raw.dia : undefined })
  return item.nome === '' ? [] : [{ id: raw.id as number, ...item }]
}

export function parseIntentions(raw: unknown): readonly Intention[] {
  if (!Array.isArray(raw)) return []
  const items = raw.flatMap(parseItem)
  return items.filter((item, index) => items.findIndex((other) => other.id === item.id) === index)
}

export function addIntention(items: readonly Intention[], input: NewIntention): readonly Intention[] {
  const item = clean(input)
  if (item.nome === '') return items
  const id = Math.max(0, ...items.map((existing) => existing.id)) + 1
  return [...items, { id, ...item }]
}

export function removeIntention(items: readonly Intention[], id: number): readonly Intention[] {
  return items.filter((item) => item.id !== id)
}

export function loadIntentions(store: KeyValueStore | undefined = browserStore()): readonly Intention[] {
  return parseIntentions(readJson(store, KEY))
}

export function persistIntentions(items: readonly Intention[], store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, items)
}
