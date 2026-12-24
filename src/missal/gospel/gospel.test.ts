import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { readingsFor } from '../lectionary'
import { loadGospel, passageVerses } from './index'
import { gospelPassages, type GospelBook } from './passage'

const FIRST_YEAR = 2026
const LAST_YEAR = 2053
const DAY_MS = 86_400_000
const BOOKS: readonly GospelBook[] = ['Mt', 'Mc', 'Lc', 'Jo']
const OMITTED = 'Mt 18,11|Mt 23,14|Mc 7,16|Mc 9,44|Mc 9,46|Mc 15,28|Lc 23,17|Jo 5,4'.split('|')

const texts = Object.fromEntries(await Promise.all(BOOKS.map(async (book) => [book, await loadGospel(book)] as const)))

function gospelsOfYears(): ReadonlyMap<string, string> {
  const start = Date.UTC(FIRST_YEAR, 0, 1)
  const days = (Date.UTC(LAST_YEAR + 1, 0, 1) - start) / DAY_MS
  return new Map(
    Array.from({ length: days }, (_, index) => liturgicalDay(new Date(start + index * DAY_MS))).map((day) => [readingsFor(day)?.evangelho ?? '', day.key]),
  )
}

const verseText = (book: GospelBook, place: string) => passageVerses(texts[book], gospelPassages(`${book} ${place}`)[0]).flat().map(({ text }) => text).join(' ')

describe('texto do Evangelho', () => {
  it('existe inteiro para todos os dias do calendário', () => {
    const problems = [...gospelsOfYears()].flatMap(([cell, key]) => {
      const passages = gospelPassages(cell)
      if (passages.length !== cell.split(' ou ').length) return [`${key}: ${cell}`]
      return passages.flatMap((passage) => {
        const groups = passageVerses(texts[passage.book], passage)
        const isComplete = passage.ranges.every(({ from, to }, index) => {
          const first = groups[index]?.[0]
          const last = groups[index]?.at(-1)
          return first?.chapter === from[0] && first.verse === from[1] && last?.chapter === to[0] && last.verse === to[1]
        })
        return isComplete ? [] : [`${key}: ${cell}`]
      })
    })
    expect(problems).toEqual([])
  })

  it('só pula os versículos que a edição da Igreja deixa de fora', () => {
    const missing = BOOKS.flatMap((book) =>
      Object.entries(texts[book]).flatMap(([chapter, verses]) => {
        const last = Math.max(...Object.keys(verses).map(Number))
        return Array.from({ length: last }, (_, index) => `${index + 1}`).filter((verse) => !verses[verse]).map((verse) => `${book} ${chapter},${verse}`)
      }),
    )
    expect(missing).toEqual(OMITTED)
  })

  it('vem sem marcas de nota, remissões nem espaços soltos', () => {
    const dirty = BOOKS.flatMap((book) =>
      Object.entries(texts[book]).flatMap(([chapter, verses]) =>
        Object.entries(verses).filter(([, text]) => /[*[\]=\u00ad]|\(\w{2,3} \d|\s{2}|^\s|\s$|\.”?\.$|–$/.test(text.replace('...', '…').replace('...', '…'))).map(([verse]) => `${book} ${chapter},${verse}`),
      ),
    )
    expect(dirty).toEqual([])
  })

  it('separa os dois versículos que vinham colados em Mateus 14', () => {
    expect(verseText('Mt', '14,16')).toContain('dai-lhe vós mesmos de comer')
    expect(verseText('Mt', '14,36')).toContain('orla de sua veste')
  })

  it('traz o cântico de Zacarias na manhã de 24 de dezembro', () => {
    expect(verseText('Lc', '1,67-79')).toMatch(/^Zacarias, seu pai.*caminho da paz\.”$/s)
  })
})
