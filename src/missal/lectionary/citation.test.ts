import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { addDays, fromIsoKey } from '../../liturgy/dates'
import { citationExample, parseCitation, readingOptions } from './citation'
import { readingsFor } from './index'

const DAYS_TO_CHECK = 1460

describe('citação bíblica', () => {
  it('troca a sigla pelo nome do livro', () => {
    expect(parseCitation('1Cor 1,3-9')).toEqual({ book: '1ª Coríntios', abbreviation: '1Cor', place: '1,3-9' })
    expect(parseCitation('Jó 19,1.23-27a')?.book).toBe('Jó')
    expect(parseCitation('Xx 1,1')).toBeUndefined()
  })

  it('separa a leitura das outras opções', () => {
    expect(readingOptions('Jo 20,1-9 ou Lc 24,13-35')).toEqual([
      { main: { book: 'João', abbreviation: 'Jo', place: '20,1-9' }, others: ['Lucas 24,13-35'] },
    ])
    expect(readingOptions('Lc 2,22-40 ou 2,22.39-40')[0].others).toEqual(['2,22.39-40'])
  })

  it('separa as sete leituras da Vigília Pascal', () => {
    const vigil = readingsFor(liturgicalDay(fromIsoKey('2027-03-27')))
    expect(readingOptions(vigil?.primeira ?? '')).toHaveLength(7)
  })

  it('explica capítulo e versículos com o Evangelho do dia', () => {
    expect(citationExample('Lc 1,46-56')).toEqual({ book: 'Lucas', abbreviation: 'Lc', chapter: '1', verses: '46-56' })
    expect(citationExample('')).toBeUndefined()
  })

  it('conhece o livro de todas as leituras de quatro anos', () => {
    const start = fromIsoKey('2026-11-29')
    const unknown = Array.from({ length: DAYS_TO_CHECK }, (_, i) => readingsFor(liturgicalDay(addDays(start, i)))).flatMap((r) =>
      [r?.primeira, r?.salmo, r?.segunda, r?.evangelho]
        .filter((cell) => cell !== undefined)
        .filter((cell) => readingOptions(cell).length !== cell.split(' + ').length || !citationExample(r?.evangelho ?? '')),
    )
    expect(unknown).toEqual([])
  })
})
