import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { utc } from '../../liturgy/dates'
import { dayCard } from '../dayCard'
import { ALL_COSTUMES, CELEBRATION_COSTUMES } from '.'

describe('costumes de todos os meses', () => {
  it('reúne os doze meses', () => {
    expect(Object.keys(CELEBRATION_COSTUMES).length).toBeGreaterThan(50)
    expect(ALL_COSTUMES.every((c) => c.texto.length > 0 && c.fonte.length > 0)).toBe(true)
  })

  it.each([
    ['Candelária', 2027, 2, 2],
    ['São José', 2027, 3, 19],
    ['Santo Antônio', 2026, 6, 13],
    ['São João', 2027, 6, 24],
    ['Finados', 2027, 11, 2],
    ['Aparecida', 2027, 10, 12],
  ])('%s mostra costume com fonte', (_nome, y, m, d) => {
    const card = dayCard(liturgicalDay(utc(y, m, d)))
    expect(card.costumes.length).toBeGreaterThan(0)
  })

  it('dia de maio sem celebração traz o mês de Maria', () => {
    const days = Array.from({ length: 31 }, (_, i) => dayCard(liturgicalDay(utc(2027, 5, i + 1))))
    expect(days.filter((c) => c.costumes.length > 0).length).toBeGreaterThan(15)
  })
})

describe('dias da Quaresma', () => {
  it('sexta-feira comum da Quaresma mostra a Via-Sacra', () => {
    const card = dayCard(liturgicalDay(utc(2027, 2, 19)))
    expect(card.costumes.some((c) => c.texto.includes('Via-Sacra'))).toBe(true)
  })

  it('dia de semana comum da Quaresma mostra a procissão dos Passos', () => {
    const card = dayCard(liturgicalDay(utc(2027, 2, 23)))
    expect(card.costumes.some((c) => c.texto.includes('Passos'))).toBe(true)
  })

  it('todo dia da Quaresma tem costume com fonte', () => {
    const vazios = Array.from({ length: 60 }, (_, i) => liturgicalDay(utc(2027, 2, 10 + i)))
      .filter((d) => d.season === 'quaresma')
      .filter((d) => dayCard(d).costumes.length === 0)
      .map((d) => d.key)
    expect(vazios).toEqual([])
  })
})
