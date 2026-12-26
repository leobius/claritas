import { once } from '../app/once'
import { prepare, scoreOf, type Prepared, type Term } from '../search/match'
import { hasEvery, spelledTerms, wordsOf } from '../search/textSearch'
import { foldSpelling } from '../text/oldSpelling'
import { SECTIONS, type CatechismSection } from './outline'
import { loadWholeText, withoutMarks } from './text'
import { UNITS, type CatechismUnit } from './units'

export interface FoundThemes {
  readonly units: readonly CatechismUnit[]
  readonly sections: readonly CatechismSection[]
}

const READY_UNITS = UNITS.map((unit) => ({ unit, words: prepare({ titulo: foldSpelling(unit.title), detalhe: foldSpelling(unit.line), corpo: [] }) }))
const READY_SECTIONS = SECTIONS.filter(({ isSummary }) => !isSummary).map((section) => ({ section, words: prepare({ titulo: foldSpelling(section.title), detalhe: '', corpo: [] }) }))

function ranked<T extends { readonly words: Prepared }>(ready: readonly T[], terms: readonly Term[]): readonly T[] {
  return ready
    .map((item) => ({ item, score: scoreOf(item.words, terms) }))
    .filter(({ score }) => score > 0)
    .toSorted((a, b) => b.score - a.score)
    .map(({ item }) => item)
}

export function findThemes(query: string): FoundThemes {
  const terms = spelledTerms(query)
  return { units: ranked(READY_UNITS, terms).map(({ unit }) => unit), sections: ranked(READY_SECTIONS, terms).map(({ section }) => section) }
}

export interface ReadyParagraph {
  readonly number: number
  readonly text: string
  readonly words: string
}

export const loadReadyCatechism = once(async (): Promise<readonly ReadyParagraph[]> =>
  (await loadWholeText()).map((paragraph) => {
    const text = withoutMarks(paragraph)
    return { number: paragraph.n, text, words: wordsOf(text) }
  }),
)

export function findParagraphs(query: string, ready: readonly ReadyParagraph[]): readonly ReadyParagraph[] {
  const terms = spelledTerms(query)
  return terms.length === 0 ? [] : ready.filter(({ words }) => hasEvery(words, terms))
}
