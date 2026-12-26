import { chapterTitle, placeId, placeOf, type BiblePlace } from './books'

export interface BiblePassage {
  readonly place: BiblePlace
  readonly verses: readonly number[]
}

const PASSAGE = /^(\S+ \d+),(\d+(?:-\d+)?(?:\.\d+(?:-\d+)?)*)$/

export function verseSpan(label: string): readonly [first: number, last: number] {
  const [first, last = first] = label.split('-').map(Number)
  return [first, last]
}

export function numbersIn(label: string): readonly number[] {
  const [first, last] = verseSpan(label)
  return Number.isNaN(first + last) ? [] : Array.from({ length: last - first + 1 }, (_, index) => first + index)
}

export function holdsVerse(label: string, verse: number | undefined): boolean {
  return verse !== undefined && numbersIn(label).includes(verse)
}

export function joinVerses(verses: readonly number[]): string {
  const sorted = [...new Set(verses)].toSorted((a, b) => a - b)
  const starts = sorted.filter((verse) => !sorted.includes(verse - 1))
  const ends = sorted.filter((verse) => !sorted.includes(verse + 1))
  return starts.map((start, index) => (start === ends[index] ? `${start}` : `${start}-${ends[index]}`)).join('.')
}

export function passageId({ place, verses }: BiblePassage): string {
  return `${placeId(place)},${joinVerses(verses)}`
}

export function passageOf(id: string): BiblePassage | undefined {
  const [, name = '', labels = ''] = PASSAGE.exec(id) ?? []
  const place = placeOf(name)
  return place && { place, verses: labels.split('.').flatMap(numbersIn) }
}

export function passageTitle({ place, verses }: BiblePassage): string {
  const title = chapterTitle(place)
  const labels = joinVerses(verses)
  return /\d$/.test(title) ? `${title},${labels}` : `${title} ${labels}`
}
