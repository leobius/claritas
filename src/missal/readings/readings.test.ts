import { describe, expect, it } from 'vitest'
import { loadBook } from '../../bible/text'
import { numbersIn } from '../../bible/verses'
import { liturgicalDay } from '../../liturgy/calendar'
import { readingsFor } from '../lectionary'
import { dayReadings } from './index'
import { NEOVULGATA } from './neovulgata.fixture'
import { RENUMBERED_CITATIONS } from './numbering'
import { passagesOf, type Passage, type VerseRange } from './passage'
import { bibleReference, passageVerses } from './text'

const FIRST_DAY = Date.UTC(2026, 0, 1)
const DAY_AFTER_LAST = Date.UTC(2054, 0, 1)
const DAY_MS = 86_400_000

const days = Array.from({ length: (DAY_AFTER_LAST - FIRST_DAY) / DAY_MS }, (_, index) => liturgicalDay(new Date(FIRST_DAY + index * DAY_MS)))
const readingsOfDays = days.map((day) => ({ key: day.key, readings: dayReadings(readingsFor(day) ?? { evangelho: '' }) }))
const citations: ReadonlyMap<string, Passage> = new Map(readingsOfDays.flatMap(({ readings }) => readings.flatMap(({ passages }) => passages.map((passage) => [`${passage.book} ${passage.place}`, passage] as const))))
const bookIds = [...new Set([...citations.values()].map(({ book }) => book))]
const books = new Map(await Promise.all(bookIds.map(async (book) => [book, await loadBook(book)] as const)))

const numbersOf = (book: string, chapter: number) => (books.get(book)?.[chapter - 1] ?? []).flatMap(({ label }) => numbersIn(label))
const lastOf = (book: string, chapter: number) => Math.max(0, ...numbersOf(book, chapter))
const lengthsOf = (book: string) => NEOVULGATA[book].split(' ').map(Number)
const span = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index)

const LEFT_OUT = 'Mt 18,11|Mt 23,14|Mc 7,16|Mc 9,44|Mc 9,46|Mc 15,28|Lc 23,17|Jo 5,4|At 8,37'.split('|')

function askedVerses(book: string, { from, to }: VerseRange): readonly string[] {
  return span(from[0], to[0]).flatMap((chapter) =>
    span(chapter === from[0] ? from[1] : 1, chapter === to[0] ? to[1] : lastOf(book, chapter)).map((verse) => `${chapter},${verse}`),
  )
}

function textOf(citation: string): string {
  const [passage] = passagesOf(citation)
  return (passageVerses(books.get(passage.book) ?? [], passage) ?? []).flat().map(({ text }) => text).join(' ')
}

describe('leituras de todos os dias, de 2026 a 2053', () => {
  it('têm a primeira leitura, o salmo e o Evangelho', () => {
    const incomplete = readingsOfDays.filter(({ readings }) => !(['primeira', 'salmo', 'evangelho'] as const).every((kind) => readings.some((reading) => reading.kind === kind)))
    expect(incomplete).toEqual([])
  })

  it('pedem só versículos que existem na Bíblia do app', () => {
    const existing = new Set<string>([...books].flatMap(([book, chapters]) => chapters.flatMap((_, index) => numbersOf(book, index + 1).map((verse) => `${book} ${index + 1},${verse}`))))
    const missing = [...citations].flatMap(([citation, { book, ranges }]) =>
      ranges
        .flatMap((range) => askedVerses(book, range).map((verse) => `${book} ${verse}`))
        .filter((verse) => !existing.has(verse) && !LEFT_OUT.includes(verse))
        .map((verse) => `${citation}: falta ${verse}`),
    )
    expect(citations.size).toBeGreaterThan(1500)
    expect(missing).toEqual([])
  })

  it('abrem com texto, sem repetir versículo', () => {
    const broken = [...citations].filter(([, passage]) => {
      const verses = (passageVerses(books.get(passage.book) ?? [], passage) ?? []).flat().map(({ chapter, label }) => `${chapter},${label}`)
      return verses.length === 0 || new Set(verses).size !== verses.length
    })
    expect(broken).toEqual([])
  })

  it('usam cada conversão da tabela', () => {
    expect(RENUMBERED_CITATIONS.filter((citation) => !citations.has(citation))).toEqual([])
  })
})

const BEFORE_THE_SPLIT = ['At 19,1-8', 'Eclo 5,1-10', 'Ez 2,2-5', 'Ez 2,8–3,4', 'Gn 49,2.8-10', 'Jó 38,1.12-21; 40,3-5', 'Nm 24,2-7.15-17a', 'Rm 7,18-25a']

const CONVERTED: readonly (readonly [citation: string, reference: string, first: string, last: string])[] = [
  ['Gn 49,29-32; 50,15-26a', 'Gênesis 49,29-33; 50,15-26', 'Em seguida, fez-lhes esta recomendação', 'num sarcófago no Egito.'],
  ['Tb 1,3; 2,1a-8', 'Tobias 1,1-3; 2,1-8', 'Tobit, da tribo e da cidade de Neftali', 'a enterrar os cadáveres!”.'],
  ['Tb 2,9-14', 'Tobias 2,10-23', 'Ora, aconteceu que um dia, cansado', 'censurava-o duramente.'],
  ['Tb 3,1-11a.16-17a', 'Tobias 3,1-13.24-25', 'Tobit, então, suspirando em meio de suas lágrimas', 'simultaneamente dirigidas ao Senhor.'],
  ['Tb 6,10-11; 7,1bcde.9-17; 8,4-9a', 'Tobias 6,10-11; 7,1.9-20; 8,4-10', 'Em seguida, Tobias disse-lhe', 'a uma ditosa velhice!”.'],
  ['Tb 11,5-17', 'Tobias 11,5-19', 'Ana, por sua vez, ia todos os dias', 'por intermédio de seu guia.'],
  ['Tb 13,2.3-4a.6.7.10', 'Tobias 13,1-4.6-9.12', 'Tobit tomou, então, a palavra', 'e possas alegrar-te sem fim!'],
  ['Tb 13,2.6.7.10', 'Tobias 13,1-2.6-9.12', 'Tobit tomou, então, a palavra', 'e possas alegrar-te sem fim!'],
  ['Est 4,17', 'Ester 14,1.3-5.12-14', 'Por sua parte, a rainha Ester', 'Conheceis tudo:'],
  ['1Mc 1,10-15.41-43.54-57.62-64', '1º Macabeus 1,11-15.41-43.54-57.62-64', 'Desses reis originou-se uma raiz de pecado', 'uma imensa cólera.'],
  ['Jó 42,1-3.5-6.12-16', 'Jó 42,1-3.5-6.12-17', 'Jó respondeu ao Senhor', 'velho e cheio de dias, morreu.'],
  ['Sl 11(12),2-3.4-5.7-8', 'Salmo 11,2-5.7-9', 'Salvai-nos, Senhor, pois desaparecem', 'se ergue entre os homens.'],
  ['Sl 59(60),3.4-5.12-13', 'Salmo 59,3-5.12-14', 'Ó Deus, vós nos rejeitastes', 'ele abaterá nossos inimigos.'],
  ['Is 63,16b-17.19b; 64,2-7', 'Isaías 63,16-17; 64,1.3-8', 'porque sois nosso pai.', 'modelados por vossas mãos.'],
  ['Os 14,2-10', 'Oseias 14,1-9', 'Volta, Israel, ao Senhor, teu Deus', 'os pecadores neles tropeçam.'],
]

const ALIKE: readonly (readonly [citation: string, first: string, last: string])[] = [
  ['Is 8,23b–9,3', 'pois não há trevas onde há angústia?', 'como no dia de Madiã.'],
  ['Jl 4,12-21', 'De pé, nações! Subi ao vale de Josafá', 'e o Senhor habitará em Sião.'],
  ['Ml 3,19-20a', 'Porque eis que vem o dia, ardente como uma fornalha.', 'ao saírem do estábulo.'],
  ['Zc 2,14-17', 'Solta gritos de alegria, regozija-te, filha de Sião.', 'de sua santa morada.”'],
  ['Dn 3,25.34-43', 'Azarias, em pé bem no meio do fogo', 'e cobri vosso nome de glória.'],
  ['Dn 3,14-20.24.49a.91-92.95', 'Nabucodonosor disse-lhes', 'que não era o seu.'],
  ['Mq 5,1-4a', 'Mas tu, Belém de Éfrata', 'e oito príncipes do povo.'],
  ['Eclo 3,3-7.14-17a', 'Pois Deus quis honrar os pais pelos filhos', 'como o gelo ao sol forte.'],
  ['Eclo 35,1-15', 'Aquele que observa a Lei', 'não faz distinção de pessoas.'],
  ['Eclo 27,33–28,9', 'Cólera e furor são ambos execráveis', 'cometeu inadvertidamente.'],
]

describe('numeração do Lecionário e da Ave-Maria', () => {
  it.each(CONVERTED)('%s está em %s', (citation, reference, first, last) => {
    expect(bibleReference(passagesOf(citation)[0])).toBe(reference)
    expect(textOf(citation).startsWith(first)).toBe(true)
    expect(textOf(citation).slice(-last.length)).toBe(last)
  })

  it.each(ALIKE)('%s tem os mesmos números nas duas', (citation, first, last) => {
    expect(textOf(citation).startsWith(first)).toBe(true)
    expect(textOf(citation).slice(-last.length)).toBe(last)
  })

  it('converte ou explica toda leitura de um capítulo com outro tamanho', () => {
    const unexplained = [...citations].filter(([citation, { book, place }]) => {
      if (book === 'Sl' || RENUMBERED_CITATIONS.includes(citation)) return false
      const chapters = new Set([...place.matchAll(/(?:^|; |–)(\d+),/g)].map((match) => Number(match[1])))
      return [...chapters].some((chapter) => lengthsOf(book)[chapter - 1] !== lastOf(book, chapter))
    })
    expect(unexplained.map(([citation]) => citation).toSorted()).toEqual(BEFORE_THE_SPLIT)
  })
})

const SPLIT_PSALMS = ['11(12)', '150', '43(44)', '59(60)', '71(72)', '93(94)']

describe('numeração dos Salmos', () => {
  const written = [...new Set([...citations.values()].filter(({ book }) => book === 'Sl').flatMap(({ place }) => place.split(';').map((section) => section.trim().split(',')[0])))]
  const hebrewLength = (psalm: string) => lengthsOf('Sl')[Number.parseInt(/\((\d+)/.exec(psalm)?.[1] ?? psalm, 10) - 1]

  it('traz primeiro o número da Vulgata, com os versículos da Neovulgata', () => {
    const same = written.filter((psalm) => !/[AB]/.test(psalm.replace(/18\(19[AB]\)/, '')))
    const different = same.filter((psalm) => hebrewLength(psalm) !== lastOf('Sl', Number.parseInt(psalm, 10)))
    expect(written.length).toBeGreaterThan(100)
    expect(different.toSorted()).toEqual(SPLIT_PSALMS)
  })

  it('confere, no tamanho, os salmos que a Vulgata junta', () => {
    expect(lastOf('Sl', 9)).toBe(lengthsOf('Sl')[8] + lengthsOf('Sl')[9])
    expect(lastOf('Sl', 113)).toBe(lengthsOf('Sl')[113] + lengthsOf('Sl')[114])
  })

  it('confere, no tamanho, os salmos que a Vulgata separa', () => {
    expect(lastOf('Sl', 114) + lastOf('Sl', 115)).toBe(lengthsOf('Sl')[115])
    expect(lastOf('Sl', 146) + lastOf('Sl', 147)).toBe(lengthsOf('Sl')[146])
  })

  it.each([
    ['Sl 9B(10),1-2.3-4.7-8.14', 'Senhor, por que ficais tão longe?'],
    ['Sl 113B(115),1-2.3-4.15-16', 'Não a nós, Senhor, não a nós'],
    ['Sl 115(116B),12-13.15-16.17-18', 'Mas que poderei retribuir ao Senhor'],
    ['Sl 147(147B),12-13.14-15.19-20', 'Salmo. Louva, ó Jerusalém, o Senhor'],
    ['Sl 114(116A),5-6', 'O Senhor é bom e justo'],
    ['Sl 22(23),1-3a.4.5.6', 'Salmo de Davi. O Senhor é meu pastor'],
  ])('abre %s no verso certo', (citation, first) => {
    expect(textOf(citation).slice(0, first.length)).toBe(first)
  })
})
