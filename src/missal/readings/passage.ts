import { chapterInBible, isRenumbered, placeInBible } from './numbering'

export type VersePoint = readonly [chapter: number, verse: number]

export interface VerseRange {
  readonly from: VersePoint
  readonly to: VersePoint
}

export interface Passage {
  readonly book: string
  readonly place: string
  readonly isPartial: boolean
  readonly isRenumbered: boolean
  readonly ranges: readonly VerseRange[]
}

const OPTION = /^(?:([1-3]?[A-Za-zÀ-ú]+) )?(\d.*)$/
const SECTION = /^(\d+[AB]?(?:\(\d+[AB]?\))?),(.+)$/
const ACROSS_CHAPTERS = /^(\d+)[a-z]*–(\d+),(\d+)[a-z]*$/
const WITHIN_CHAPTER = /^(\d+)[a-z]*(?:-(\d+)[a-z]*)?$/
const LETTER = /\d[a-z]/

interface Walk {
  readonly chapter: number
  readonly ranges: readonly VerseRange[]
}

function addPiece({ chapter, ranges }: Walk, piece: string): Walk {
  const across = ACROSS_CHAPTERS.exec(piece)
  if (across) {
    const [, start, nextChapter, end] = across
    const next = Number(nextChapter)
    return { chapter: next, ranges: [...ranges, { from: [chapter, Number(start)], to: [next, Number(end)] }] }
  }
  const within = WITHIN_CHAPTER.exec(piece)
  if (!within) throw new Error(`Citação que não se entende: ${piece}`)
  const [, start, end = start] = within
  return { chapter, ranges: [...ranges, { from: [chapter, Number(start)], to: [chapter, Number(end)] }] }
}

function moved({ from, to }: VerseRange, shift: number): VerseRange {
  return { from: [from[0], from[1] + shift], to: [to[0], to[1] + shift] }
}

function sectionRanges(section: string): readonly VerseRange[] {
  const match = SECTION.exec(section.trim())
  if (!match) throw new Error(`Citação sem capítulo: ${section}`)
  const [, written, verses] = match
  const { chapter, shift } = chapterInBible(written)
  return verses.split('.').reduce(addPiece, { chapter, ranges: [] }).ranges.map((range) => moved(range, shift))
}

function passageAt(book: string, place: string): Passage {
  return {
    book,
    place,
    isPartial: LETTER.test(place),
    isRenumbered: isRenumbered(book, place),
    ranges: placeInBible(book, place).split(';').flatMap(sectionRanges),
  }
}

export function passagesOf(cell: string): readonly Passage[] {
  return cell.split(' ou ').reduce<readonly Passage[]>((passages, option) => {
    const [, written, place] = OPTION.exec(option.trim()) ?? []
    const book = written ?? passages.at(-1)?.book
    return book && place ? [...passages, passageAt(book, place)] : passages
  }, [])
}
