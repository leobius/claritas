import { fold } from '../text/fold'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type NoteField = 'antes' | 'durante' | 'depois'

export const NOTE_FIELDS: readonly NoteField[] = ['antes', 'durante', 'depois']

export interface MassNote {
  readonly date: string
  readonly antes: string
  readonly durante: string
  readonly depois: string
  readonly updatedAt: string
}

export type NoteBook = Readonly<Record<string, MassNote>>

const KEY = 'caderno'
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/

function text(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function isEmpty(note: MassNote): boolean {
  return NOTE_FIELDS.every((field) => note[field].trim().length === 0)
}

export function emptyNote(date: string): MassNote {
  return { date, antes: '', durante: '', depois: '', updatedAt: '' }
}

export function parseNotes(raw: unknown): NoteBook {
  if (!isRecord(raw)) return {}
  const entries = Object.entries(raw).flatMap(([date, value]): [string, MassNote][] => {
    if (!DATE_KEY.test(date) || !isRecord(value)) return []
    const note = { date, antes: text(value.antes), durante: text(value.durante), depois: text(value.depois), updatedAt: text(value.updatedAt) }
    return isEmpty(note) ? [] : [[date, note]]
  })
  return Object.fromEntries(entries)
}

export function noteFor(book: NoteBook, date: string): MassNote {
  return book[date] ?? emptyNote(date)
}

export function updateNote(book: NoteBook, date: string, field: NoteField, value: string, now: Date = new Date()): NoteBook {
  const next = { ...noteFor(book, date), [field]: value, updatedAt: now.toISOString() }
  if (isEmpty(next)) return deleteNote(book, date)
  return { ...book, [date]: next }
}

export function appendToNote(book: NoteBook, date: string, field: NoteField, value: string, now: Date = new Date()): NoteBook {
  const current = noteFor(book, date)[field].trim()
  return updateNote(book, date, field, current ? `${current}\n\n${value}` : value, now)
}

export function pastNotes(book: NoteBook): readonly MassNote[] {
  return Object.values(book).toSorted((a, b) => b.date.localeCompare(a.date))
}

export function deleteNote(book: NoteBook, date: string): NoteBook {
  return Object.fromEntries(Object.entries(book).filter(([key]) => key !== date))
}

export function searchNotes(notes: readonly MassNote[], query: string, dateLabel: (date: string) => string = (d) => d): readonly MassNote[] {
  const terms = fold(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return notes
  return notes.filter((note) => {
    const haystack = fold([dateLabel(note.date), note.date, ...NOTE_FIELDS.map((field) => note[field])].join(' '))
    return terms.every((term) => haystack.includes(term))
  })
}

export function loadNotes(store: KeyValueStore | undefined = browserStore()): NoteBook {
  return parseNotes(readJson(store, KEY))
}

export function persistNotes(book: NoteBook, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, book)
}
