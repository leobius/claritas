import { describe, expect, it } from 'vitest'
import type { Intention } from '../cloud/contract'
import { askedWhen, authorOf, commenterOf, commentsLabel, countsFor, endsWhen, hasOthersPraying } from './words'

const TODAY = '2027-01-02'
const base: Intention = { id: 'a', texto: 'Rezem por mim', autor: { id: 'ana', nome: 'Ana' }, criadaEm: '2027-01-02T13:00:00Z', acabaEm: '2027-01-14T13:00:00Z', minha: false, coracoes: 0, oracoes: 0, comentarios: 0, minhas: [] }

describe('palavras do mural', () => {
  it('diz quando foi pedido em dias, sem hora', () => {
    expect(askedWhen('2027-01-02T13:00:00Z', TODAY)).toBe('Hoje')
    expect(askedWhen('2027-01-01T13:00:00Z', TODAY)).toBe('Ontem')
    expect(askedWhen('2026-12-28T13:00:00Z', TODAY)).toBe('Há 5 dias')
  })

  it('um relógio adiantado no servidor não vira data no futuro', () => {
    expect(askedWhen('2027-01-03T13:00:00Z', TODAY)).toBe('Hoje')
  })

  it('diz quando some', () => {
    expect(endsWhen(base, TODAY)).toBe('Some em 12 dias')
    expect(endsWhen({ ...base, acabaEm: '2027-01-03T13:00:00Z' }, TODAY)).toBe('Some amanhã')
    expect(endsWhen({ ...base, acabaEm: '2027-01-02T20:00:00Z' }, TODAY)).toBe('Some hoje')
  })

  it('nunca mostra zero a quem pediu', () => {
    expect(countsFor(base)).toBe('')
    expect(countsFor({ ...base, oracoes: 7 })).toBe('7 pessoas rezaram por você')
    expect(countsFor({ ...base, coracoes: 1 })).toBe('1 coração')
    expect(countsFor({ ...base, oracoes: 1, coracoes: 3 })).toBe('1 pessoa rezou por você e 3 corações')
  })

  it('"já estão rezando" não conta a oração de quem lê', () => {
    expect(hasOthersPraying({ ...base, oracoes: 1, minhas: ['rezei'] })).toBe(false)
    expect(hasOthersPraying({ ...base, oracoes: 2, minhas: ['rezei'] })).toBe(true)
    expect(hasOthersPraying({ ...base, oracoes: 1, minhas: ['coracao'] })).toBe(true)
  })

  it('mostra quem pediu, ou que foi sem nome', () => {
    expect(authorOf(base)).toBe('Ana')
    expect(authorOf({ ...base, autor: null })).toBe('Alguém')
    expect(authorOf({ ...base, minha: true })).toBe('Seu pedido')
    expect(authorOf({ ...base, minha: true, autor: null })).toBe('Seu pedido, sem nome')
  })

  it('o número de comentários é só para quem pediu', () => {
    expect(commentsLabel({ ...base, comentarios: 4 })).toBe('Ler os comentários')
    expect(commentsLabel({ ...base, comentarios: 1, minha: true })).toBe('Ler 1 comentário')
    expect(commentsLabel({ ...base, comentarios: 4, minha: true })).toBe('Ler 4 comentários')
  })
})

it('quem comenta no próprio pedido sem nome continua sem nome', () => {
  const comment = { id: 'c1', texto: 'Continuem rezando, por favor.', criadoEm: '2027-01-02T12:00:00Z', autor: null, meu: false }
  expect(commenterOf(comment)).toBe('Quem pediu')
  expect(commenterOf({ ...comment, meu: true })).toBe('Você')
  expect(commenterOf({ ...comment, autor: { id: 'p1', nome: 'Beatriz' } })).toBe('Beatriz')
})
