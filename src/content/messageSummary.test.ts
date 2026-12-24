import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import { dayCard } from './dayCard'
import { messageSummary } from './messageSummary'

const EMPTY = { costumes: [], oracoes: [] }

describe('o que há na mensagem do dia', () => {
  it('diz tudo o que a mensagem traz', () => {
    expect(messageSummary(dayCard(liturgicalDay(fromIsoKey('2026-12-24'))))).toBe('Costumes, algo para viver e orações')
  })

  it('não promete o que o dia não tem', () => {
    expect(messageSummary({ ...EMPTY, pratica: 'Visitar alguém' })).toBe('Algo para viver')
    expect(messageSummary({ ...EMPTY, costumes: [{ texto: 'Levar rosas', fonte: 'Nican Mopohua' }] })).toBe('Um costume')
  })
})
