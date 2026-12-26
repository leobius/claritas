import { placeId, placeOf, type BiblePlace } from '../bible/books'
import { passageOf } from '../bible/verses'
import { browserStore, readJson, writeJson, type KeyValueStore } from './store'

const KEY = 'biblia-parada'

export interface BibleStop extends BiblePlace {
  readonly verse?: number
}

export function parseBibleStop(raw: unknown): BibleStop | null {
  if (typeof raw !== 'string') return null
  const passage = passageOf(raw)
  return passage ? { ...passage.place, verse: passage.verses[0] } : (placeOf(raw) ?? null)
}

export function bibleStopId(stop: BibleStop): string {
  return [placeId(stop), stop.verse].filter(Boolean).join(',')
}

export function moveBibleStop(before: BibleStop | null, after: BibleStop): BibleStop {
  return before && bibleStopId(before) === bibleStopId(after) ? before : after
}

export function loadBibleStop(store: KeyValueStore | undefined = browserStore()): BibleStop | null {
  return parseBibleStop(readJson(store, KEY))
}

export function persistBibleStop(stop: BibleStop | null, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, stop && bibleStopId(stop))
}
