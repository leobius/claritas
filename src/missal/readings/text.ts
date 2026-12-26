import { bookName } from '../lectionary/citation'
import type { BookText } from '../../bible/text'
import { joinVerses, numbersIn, verseSpan } from '../../bible/verses'
import type { Passage, VersePoint, VerseRange } from './passage'

const LONGEST_NUMBER = 3

export interface ReadingVerse {
  readonly chapter: number
  readonly label: string
  readonly text: string
}

export type VerseGroup = readonly ReadingVerse[]

function holdsPoint(text: BookText, [chapter, verse]: VersePoint): boolean {
  return (text[chapter - 1] ?? []).some(({ label }) => numbersIn(label).includes(verse))
}

function rangeVerses(text: BookText, { from, to }: VerseRange): VerseGroup {
  return text.slice(from[0] - 1, to[0]).flatMap((verses, index) => {
    const chapter = from[0] + index
    return verses
      .filter(({ label }) => {
        const [first, last] = verseSpan(label)
        return (chapter > from[0] ? last >= 1 : last >= from[1]) && (chapter < to[0] ? first >= 1 : first <= to[1])
      })
      .map((verse) => ({ chapter, ...verse }))
  })
}

const sameVerse = (a: ReadingVerse) => (b: ReadingVerse) => a.chapter === b.chapter && a.label === b.label

export function passageVerses(text: BookText, { ranges }: Passage): readonly VerseGroup[] | undefined {
  if (!ranges.every(({ from, to }) => holdsPoint(text, from) && holdsPoint(text, to))) return undefined
  return ranges
    .reduce<readonly VerseGroup[]>((groups, range) => {
      const seen = groups.flat()
      return [...groups, rangeVerses(text, range).filter((verse) => !seen.some(sameVerse(verse)))]
    }, [])
    .filter((group) => group.length > 0)
}

function follows(next: ReadingVerse, last: ReadingVerse | undefined): boolean {
  return last !== undefined && next.chapter === last.chapter && verseSpan(next.label)[0] === verseSpan(last.label)[1] + 1
}

export function joinNeighbors(groups: readonly VerseGroup[]): readonly VerseGroup[] {
  return groups.reduce<readonly VerseGroup[]>((joined, group) => {
    const last = joined.at(-1)
    return last && follows(group[0], last.at(-1)) ? [...joined.slice(0, -1), [...last, ...group]] : [...joined, group]
  }, [])
}

export function verseNumber({ chapter, label }: ReadingVerse, previous: ReadingVerse | undefined): string {
  return previous && previous.chapter !== chapter ? `${chapter},${label}` : label
}

export function isWideNumber(number: string): boolean {
  return number.length > LONGEST_NUMBER
}

export function bibleReference({ book, ranges }: Passage): string {
  const chapters = [...new Set(ranges.map(({ from }) => from[0]))]
  const places = chapters.map((chapter) => {
    const verses = ranges.filter(({ from }) => from[0] === chapter).flatMap(({ from, to }) => numbersIn(`${from[1]}-${to[1]}`))
    return `${chapter},${joinVerses(verses)}`
  })
  return `${bookName(book)} ${places.join('; ')}`
}
