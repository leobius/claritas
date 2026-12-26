import { once } from '../app/once'
import { hasEvery, spelledTerms, wordsOf } from '../search/textSearch'
import { BOOKS, type BiblePlace } from './books'
import { loadBook } from './text'

export interface ReadyVerse {
  readonly place: BiblePlace
  readonly label: string
  readonly text: string
  readonly words: string
}

async function readyBook(book: string): Promise<readonly ReadyVerse[]> {
  const text = await loadBook(book)
  return text.flatMap((verses, index) => verses.map(({ label, text: words }) => ({ place: { book, chapter: index + 1 }, label, text: words, words: wordsOf(words) })))
}

export const loadReadyBible = once(async (): Promise<readonly ReadyVerse[]> => {
  const ready: (readonly ReadyVerse[])[] = []
  for (const { id } of BOOKS) ready.push(await readyBook(id))
  return ready.flat()
})

export function findVerses(query: string, ready: readonly ReadyVerse[]): readonly ReadyVerse[] {
  const terms = spelledTerms(query)
  if (terms.length === 0) return []
  const phrase = wordsOf(query).trimEnd()
  const found = ready.filter(({ words }) => hasEvery(words, terms))
  const together = found.filter(({ words }) => words.includes(phrase))
  const apart = found.filter(({ words }) => !words.includes(phrase))
  return [...together, ...apart]
}
