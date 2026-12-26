import { bookTitle, placeId, TESTAMENTS, type BibleBook, type BookGroup } from '../bible/books'
import type { SearchItem } from './catalog'
import { prepare, scoreOf, termsOf } from './match'

const TITLES: Readonly<Record<string, string>> = {
  Mt: 'Evangelho de Mateus',
  Mc: 'Evangelho de Marcos',
  Lc: 'Evangelho de Lucas',
  Jo: 'Evangelho de João',
  Tg: 'Carta de Tiago',
  Jd: 'Carta de Judas',
  Tt: 'Carta a Tito',
}

const OTHER_NAMES: Readonly<Record<string, readonly string[]>> = {
  Sl: ['Saltério'],
  Ecl: ['Coélet', 'Qohélet'],
  Ct: ['Cantares'],
  Eclo: ['Sirácida', 'Sirac'],
  Ap: ['Revelação'],
}

const ORDINALS: Readonly<Record<string, string>> = { '1': 'primeiro primeira', '2': 'segundo segunda', '3': 'terceiro terceira' }

function itemOf({ id, chapters }: BibleBook, { title }: BookGroup): SearchItem {
  return {
    id: `biblia-${id}`,
    titulo: TITLES[id] ?? bookTitle(id),
    detalhe: `${title} · ${id}`,
    corpo: ['livro', ORDINALS[id[0]] ?? '', ...(OTHER_NAMES[id] ?? [])],
    leva: { tipo: 'pagina', page: chapters === 1 ? { kind: 'capitulo', id: placeId({ book: id, chapter: 1 }) } : { kind: 'livro', id } },
  }
}

export const BIBLE_ITEMS: readonly SearchItem[] = TESTAMENTS.flatMap(({ groups }) => groups.flatMap((group) => group.books.map((book) => itemOf(book, group))))

const TITLE_HIT = 2
const READY = BIBLE_ITEMS.map((item) => ({ item, words: prepare(item) }))

export function findBooks(query: string): readonly SearchItem[] {
  const terms = termsOf(query)
  return READY.map(({ item, words }) => ({ item, score: scoreOf(words, terms) }))
    .filter(({ score }) => score >= TITLE_HIT)
    .toSorted((a, b) => b.score - a.score)
    .map(({ item }) => item)
}
