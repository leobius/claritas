import type { BibleVerse, BookText } from '../bible/text'
import { verseSpan } from '../bible/verses'
import { bookName } from '../missal/lectionary/citation'
import type { Passage, PassageRange } from './text'

export const LONGEST_QUOTE = 6

export interface PassageVerses {
  readonly verses: readonly BibleVerse[]
  readonly isWhole: boolean
}

function versesIn(text: BookText, [chapter, verse, lastChapter, lastVerse]: PassageRange): readonly BibleVerse[] {
  return text.slice(chapter - 1, lastChapter).flatMap((verses, index, { length }) =>
    verses.filter((item) => {
      const [first, last] = verseSpan(item.label)
      return (index > 0 || last >= verse) && (index < length - 1 || first <= lastVerse)
    }),
  )
}

export function passageVerses(text: BookText, { r }: Passage): PassageVerses {
  if (r.some(([, verse]) => verse === 0)) return { verses: [], isWhole: false }
  const verses = r.flatMap((range) => versesIn(text, range))
  return verses.length > LONGEST_QUOTE ? { verses: [], isWhole: false } : { verses, isWhole: true }
}

export function passagePlace({ l, r }: Passage): { readonly id: string; readonly verse: number | undefined } {
  const [chapter, verse] = r[0]
  return { id: `${l} ${chapter}`, verse: verse || undefined }
}

export function passageLabel({ l, p, r }: Passage): string {
  const name = `${bookName(l)} ${p}`
  const chapter = r[0][0]
  return l === 'Sl' && !p.startsWith(`${chapter},`) && p !== String(chapter) ? `${name} (aqui, Salmo ${chapter})` : name
}
