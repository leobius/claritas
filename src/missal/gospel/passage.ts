export type GospelBook = 'Mt' | 'Mc' | 'Lc' | 'Jo'

export type VersePoint = readonly [chapter: number, verse: number]

export interface VerseRange {
  readonly from: VersePoint
  readonly to: VersePoint
}

export interface GospelPassage {
  readonly book: GospelBook
  readonly place: string
  readonly isPartial: boolean
  readonly ranges: readonly VerseRange[]
}

const OPTION = /^(?:(Mt|Mc|Lc|Jo) )?(\d.*)$/
const SECTION = /^(\d+),(.+)$/
const ACROSS_CHAPTERS = /^(\d+)[a-z]?–(\d+),(\d+)[a-z]?$/
const WITHIN_CHAPTER = /^(\d+)[a-z]?(?:-(\d+)[a-z]?)?$/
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

function sectionRanges(section: string): readonly VerseRange[] {
  const match = SECTION.exec(section.trim())
  if (!match) throw new Error(`Citação sem capítulo: ${section}`)
  const [, chapter, verses] = match
  return verses.split('.').reduce(addPiece, { chapter: Number(chapter), ranges: [] }).ranges
}

export function gospelPassages(cell: string): readonly GospelPassage[] {
  return cell.split(' ou ').reduce<readonly GospelPassage[]>((passages, option) => {
    const match = OPTION.exec(option.trim())
    const book = (match?.[1] as GospelBook | undefined) ?? passages.at(-1)?.book
    if (!match || !book) return passages
    const place = match[2]
    return [...passages, { book, place, isPartial: LETTER.test(place), ranges: place.split(';').flatMap(sectionRanges) }]
  }, [])
}
