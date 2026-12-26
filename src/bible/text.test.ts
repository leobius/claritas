import { describe, expect, it } from 'vitest'
import { loadGospel } from '../missal/gospel'
import { BOOKS } from './books'
import { BOOK_FILES, loadBook, type BibleVerse } from './text'
import { numbersIn } from './verses'

const NOT_IN_CHURCH_EDITION = 'At 8,37|At 15,34|At 28,29'.split('|')
const MOVED_BY_EDITION = 'Is 41,6|Is 41,7'.split('|')
const FROM_SECOND_COPY = 'Sl 88,11|Jn 1,12|At 3,1|2Cr 2,1'.split('|')
const EDITION_BRACKETS = 'At 9,5|At 9,6'.split('|')
const MARKS = /[*=\u00ad]|’’|\(\w{2,3} \d|\(\d+,\d|\(l\)|\s{2}|^\s|\s$|^[,.;:)]|\s[,.;:!?]|[a-zà-ú][.,;:!?][A-Za-zà-ú“]|[?!]\.(\s|$)|”\.\.|,;/
const HYPHEN_OF_LINE = /[A-Za-zà-ú]- [a-zà-ú]|-$/

const books = await Promise.all(BOOKS.map(async (book) => ({ ...book, text: await loadBook(book.id) })))
const chapterOf = (id: string, chapter: number) => books.find((book) => book.id === id)?.text[chapter - 1] ?? []
const verseOf = (place: string) => {
  const [, id, chapter, label] = /^(\S+) (\d+),(.+)$/.exec(place) ?? []
  return chapterOf(id, Number(chapter)).find((verse) => verse.label === label)?.text
}
const everyVerse = books.flatMap(({ id, text }) => text.flatMap((verses, index) => verses.map((verse) => ({ place: `${id} ${index + 1},${verse.label}`, ...verse }))))

function skipped(verses: readonly BibleVerse[]): readonly number[] {
  const numbers = verses.flatMap(({ label }) => {
    const [from, to = from] = label.split('-').map(Number)
    return Array.from({ length: to - from + 1 }, (_, index) => from + index)
  })
  expect(numbers).toEqual(numbers.toSorted((a, b) => a - b))
  expect(new Set(numbers).size).toBe(numbers.length)
  return Array.from({ length: Math.max(...numbers) }, (_, index) => index + 1).filter((number) => !numbers.includes(number))
}

describe('texto da Bíblia', () => {
  it('traz os 73 livros, com todos os capítulos, e nenhum vazio', () => {
    expect(books.filter(({ text, chapters }) => text.length !== chapters).map(({ id }) => id)).toEqual([])
    expect(books.flatMap(({ id, text }) => text.flatMap((verses, index) => (verses.length > 0 ? [] : [`${id} ${index + 1}`])))).toEqual([])
    expect(everyVerse.filter(({ text }) => !/[a-zà-ú]{2}/i.test(text)).map(({ place }) => place)).toEqual([])
  })

  it('traz os Evangelhos iguais aos da Missa, sem guardar outra cópia', async () => {
    for (const id of ['Mt', 'Mc', 'Lc', 'Jo'] as const) {
      const gospel = Object.values(await loadGospel(id)).map((verses) => Object.entries(verses).map(([label, text]) => ({ label, text })))
      expect(books.find((book) => book.id === id)?.text).toEqual(gospel)
      expect(Object.keys(BOOK_FILES)).not.toContain(id)
    }
    expect(Object.keys(BOOK_FILES)).toHaveLength(69)
  })

  it('numera os versículos sem pular nem repetir, a não ser onde se sabe por quê', () => {
    const missing = books
      .filter(({ id }) => !['Mt', 'Mc', 'Lc', 'Jo'].includes(id))
      .flatMap(({ id, text }) => text.flatMap((verses, index) => skipped(verses).map((number) => `${id} ${index + 1},${number}`)))
    expect(missing).toEqual([...MOVED_BY_EDITION, ...NOT_IN_CHURCH_EDITION])
    expect(verseOf('Is 40,19')).toMatch(/\(41,6\) Prestam-se assistência.* \(41,7\) O fundidor estimula/)
  })

  it('todo versículo tem número, e por isso pode ser escolhido, salvo e citado', () => {
    expect(books.flatMap(({ id, text }) => text.flatMap((verses, index) => verses.filter(({ label }) => numbersIn(label).length === 0).map(({ label }) => `${id} ${index + 1} ${label}`)))).toEqual([])
  })

  it('vem sem marcas de nota, remissões, quebras de linha nem espaços soltos', () => {
    expect(everyVerse.filter(({ place, text }) => place !== 'Is 40,19' && (MARKS.test(text) || HYPHEN_OF_LINE.test(text))).map(({ place }) => place)).toEqual([])
    expect(everyVerse.filter(({ text }) => /[[\]]/.test(text)).map(({ place }) => place)).toEqual(EDITION_BRACKETS)
  })

  it('os números que sobram no texto são da própria frase, e não versículo colado', () => {
    const glued = everyVerse.filter(({ text }) => /(^|[^\d.])\d{1,2}(-\d{1,2})? [a-zà-úA-ZÀ-Ú“]/.test(text)).map(({ place }) => place)
    expect(glued).toEqual(['1Cr 12,28', '1Cr 15,9', 'Lc 19,16', 'Lc 19,18', 'At 4,22'])
  })

  it('separa os versículos que a fonte traz grudados', () => {
    expect(verseOf('2Rs 19,16')).toMatch(/^Inclinai, Senhor/)
    expect(verseOf('Dn 4,27')).toMatch(/^fazia esta reflexão/)
    expect(verseOf('Js 15,22-32')).toMatch(/^Cabseel/)
    expect(verseOf('Esd 2,3-35')).toMatch(/^filhos de Faros/)
  })

  it('traz os versículos que faltavam na fonte', () => {
    expect(FROM_SECOND_COPY.filter((place) => !verseOf(place))).toEqual([])
    expect(verseOf('Jn 1,12')).toMatch(/^Tomai-me, disse Jonas/)
    expect(verseOf('Jn 1,13')).toMatch(/^Os homens remavam/)
  })

  it('guarda as partes gregas de Ester e Daniel e a numeração latina dos Salmos', () => {
    expect(verseOf('Est 10,4')).toMatch(/^E Mardoqueu disse/)
    expect(verseOf('Dn 13,1')).toBeTruthy()
    expect(verseOf('Dn 14,41')).toBeTruthy()
    expect(verseOf('Sl 22,1')).toMatch(/O Senhor é meu pastor/)
    expect(verseOf('Sl 9,22')).toMatch(/^Senhor, por que ficais tão longe/)
    expect(verseOf('Sl 118,9')).toMatch(/^Bet: Como um jovem/)
  })
})
