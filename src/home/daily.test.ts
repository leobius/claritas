import { describe, expect, it } from 'vitest'
import { utc } from '../liturgy/dates'
import type { Prayer } from '../prayers/types'
import { dayOfYear, prayerOfDay, teaser } from './daily'

const prayer = (id: string, categoria: Prayer['categoria']): Prayer => ({
  id,
  titulo: id,
  categoria,
  resumo: '',
  quando: '',
  porque: '',
  comoRezar: [],
  texto: [],
  fonte: '',
})

describe('oração do dia', () => {
  it('não escolhe nada sem orações', () => {
    expect(prayerOfDay([], 3)).toBeUndefined()
  })

  it('alterna as orações e pula salmos e novenas', () => {
    const list = [prayer('a', 'basicas'), prayer('s', 'salmos'), prayer('b', 'marianas'), prayer('n', 'novenas')]
    expect(prayerOfDay(list, 0)?.id).toBe('a')
    expect(prayerOfDay(list, 1)?.id).toBe('b')
    expect(prayerOfDay(list, 2)?.id).toBe('a')
  })

  it('conta o dia do ano a partir de zero', () => {
    expect(dayOfYear(utc(2026, 1, 1))).toBe(0)
    expect(dayOfYear(utc(2026, 12, 31))).toBe(364)
  })
})

describe('chamada curta', () => {
  it('mantém texto curto', () => {
    expect(teaser('  Uma frase.  ')).toBe('Uma frase.')
  })

  it('corta em frases inteiras quando possível', () => {
    expect(teaser('Primeira frase. Segunda frase bem longa que passa do limite.', 20)).toBe('Primeira frase.')
  })

  it('corta numa palavra quando a primeira frase é longa demais', () => {
    expect(teaser('Uma frase muito longa sem ponto final no meio', 20)).toBe('Uma frase muito…')
  })
})
