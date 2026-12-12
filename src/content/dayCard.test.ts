import { describe, expect, it } from 'vitest'
import { liturgicalDay, monthDays } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import { dayCard } from './dayCard'

const cardOf = (key: string) => dayCard(liturgicalDay(fromIsoKey(key)))

describe('dayCard', () => {
  it('usa o texto escrito para a data quando existe', () => {
    const card = cardOf('2026-12-12')
    expect(card.titulo).toBe('Alegria do Advento')
    expect(card.texto).toContain('vela rosa')
    expect(card.pratica).toContain('sozinho')
    expect(card.tradicao).toBe(card.costumes[0]?.texto)
    expect(card.tradicao).toContain('Guadalupe')
    expect(card.ilustracao).toBe('coroa-do-advento')
  })

  it('usa o texto da celebração quando não há texto da data', () => {
    const card = cardOf('2027-10-12')
    expect(card.titulo).toBe('Padroeira do Brasil')
    expect(card.faixa).toBe('Mês do Rosário')
  })

  it('cai no texto do tempo litúrgico em dia sem celebração', () => {
    const free = monthDays(2027, 7).find((day) => day.season === 'comum' && !day.celebration && day.commemorations.length === 0)
    expect(free).toBeDefined()
    const card = dayCard(free!)
    expect(card.titulo).toBe('Tempo Comum')
    expect(card.tradicao).toBeTruthy()
    expect(card.ilustracao).toBe('ramo')
  })

  it('apresenta o santo do dia mesmo sem texto próprio', () => {
    const card = cardOf('2027-01-28')
    expect(card.titulo).toBe('São Tomás de Aquino')
    expect(card.texto).toContain('São Tomás de Aquino')
    expect(card.ilustracao).toBe('lirio')
  })

  it('tem card para todos os dias de 2027', () => {
    for (let month = 1; month <= 12; month++) {
      monthDays(2027, month).forEach((day) => {
        const card = dayCard(day)
        expect(card.texto.length).toBeGreaterThan(20)
        expect(card.titulo.length).toBeGreaterThan(0)
        expect(card.tradicao.length).toBeGreaterThan(20)
      })
    }
  })
})
