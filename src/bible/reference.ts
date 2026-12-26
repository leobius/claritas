import { bookName } from '../missal/lectionary/citation'
import { fold } from '../text/fold'
import { BOOKS, bookById, type BiblePlace } from './books'
import { otherPsalmNumber } from './psalms'
import { verseSpan } from './verses'

export interface BibleReference {
  readonly place: BiblePlace
  readonly verses: readonly [first: number, last: number] | undefined
  readonly note?: string
}

const PSALMS = 'Sl'
const SHORTEST_NAME = 3
const REFERENCE = /^((?:[123] ?)?[a-z]+(?: [a-z]+)*?) ?(\d+)(?:(?: ?[,.:] ?| )(\d+)(?: ?- ?(\d+))?)?$/
const OPENINGS = /^(?:o )?(?:livro|evangelho|carta|epistola)(?: aos| a| ao| as)? (?:de |do |da |dos |segundo )?/
const ORDINALS = [
  [/^(?:primeir[ao]|1[ao]|1[ªº]|i) (?=[a-z])/, '1 '],
  [/^(?:segund[ao]|2[ao]|2[ªº]|ii) (?=[a-z])/, '2 '],
  [/^(?:terceir[ao]|3[ao]|3[ªº]|iii) (?=[a-z])/, '3 '],
] as const
const OTHER_NAMES: Readonly<Record<string, string>> = { atos: 'At', cantares: 'Ct', cantico: 'Ct', sirac: 'Eclo', siracida: 'Eclo', salmos: PSALMS, apoc: 'Ap', job: 'Jó' }

const plainName = (name: string) => fold(name).replace(/^(\d)[ªº]? /, '$1 ')
const NAMES = BOOKS.map(({ id }) => ({ id, name: plainName(bookName(id)), initials: fold(id).replace(/^(\d)/, '$1 ') }))

function bookNamed(name: string, isAccented: boolean): string | undefined {
  if (name === 'jo') return isAccented ? 'Jó' : 'Jo'
  const spaced = name.replace(/^(\d) ?/, '$1 ')
  const exact = NAMES.find((book) => book.name === spaced || book.initials === spaced)
  if (exact) return exact.id
  if (OTHER_NAMES[name]) return OTHER_NAMES[name]
  if (name.length < SHORTEST_NAME) return undefined
  const starting = NAMES.filter((book) => book.name.startsWith(spaced))
  return starting.length === 1 ? starting[0].id : undefined
}

function numbersElsewhere(psalm: number): readonly number[] {
  const label = otherPsalmNumber(psalm)
  return label ? (label.split(',')[0].match(/\d+/g) ?? []).map(Number) : [psalm]
}

function psalmsNumbered(number: number, verses: BibleReference['verses']): readonly BibleReference[] {
  const count = bookById(PSALMS)?.chapters ?? 0
  const all = Array.from({ length: count }, (_, index) => index + 1)
  const elsewhere = all.filter((psalm) => numbersElsewhere(psalm).includes(number))
  return [...new Set([...elsewhere, number])]
    .filter((psalm) => psalm <= count)
    .map((chapter) => {
      const other = otherPsalmNumber(chapter)
      return { place: { book: PSALMS, chapter }, verses, note: other && `Em outras Bíblias, ${other}` }
    })
}

function spanOf(first: string | undefined, last: string | undefined): BibleReference['verses'] {
  if (!first) return undefined
  const [from, to] = verseSpan(last ? `${first}-${last}` : first)
  return to >= from ? [from, to] : [from, from]
}

export function referencesIn(query: string): readonly BibleReference[] {
  const typed = query.trim().toLowerCase()
  const plain = ORDINALS.reduce((text, [pattern, number]) => text.replace(pattern, number), fold(typed).replace(/\s+/g, ' ').replace(OPENINGS, '').replace(/^s(?:ao|anto) /, ''))
  const [, name, chapterText, first, last] = REFERENCE.exec(plain) ?? []
  const book = name && bookById(bookNamed(name, typed.startsWith('jó')) ?? '')
  if (!book) return []
  const chapter = Number(chapterText)
  const verses = spanOf(first, last)
  if (book.id === PSALMS) return psalmsNumbered(chapter, verses)
  if (book.chapters === 1 && !verses && chapter > 1) return [{ place: { book: book.id, chapter: 1 }, verses: [chapter, chapter] }]
  return chapter >= 1 && chapter <= book.chapters ? [{ place: { book: book.id, chapter }, verses }] : []
}
