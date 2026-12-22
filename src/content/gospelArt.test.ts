import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../liturgy/calendar'
import { addDays, fromIsoKey } from '../liturgy/dates'
import { GOSPEL_ART } from './art/evangelhos'
import { dayCard } from './dayCard'
import { PAINTING_TITLES } from './gospelArt'

const THREE_YEARS = 365 * 3
const DAYS = Array.from({ length: THREE_YEARS }, (_, i) => liturgicalDay(addDays(fromIsoKey('2026-11-29'), i)))
const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/*.jpg')).map((path) => path.replace('/public', '')))

describe('pintura do Evangelho do dia', () => {
  it('todo dia sem santo em destaque tem uma pintura', () => {
    const missing = DAYS.filter((day) => !dayCard(day).destaque && !dayCard(day).arte)
    expect(missing.map((day) => day.key)).toEqual([])
  })

  it('a pintura combina com o Evangelho', () => {
    const storm = dayCard(liturgicalDay(fromIsoKey('2027-01-30')))
    expect(storm.titulo).toBe('Jesus dorme na popa')
    expect(storm.arte?.titulo).toBe('Cristo na tempestade no mar da Galileia')
  })

  it('cada título ligado a uma pintura existe mesmo num dia do calendário', () => {
    const titles = new Set(DAYS.map((day) => dayCard(day).titulo))
    const mapped = Object.values(PAINTING_TITLES).flat()
    expect(new Set(mapped).size).toBe(mapped.length)
    const unknown = mapped.filter((title) => !titles.has(title))
    expect(unknown).toEqual([])
  })

  it('os arquivos existem', () => {
    expect(Object.values(GOSPEL_ART).filter((art) => !FILES.has(art.arquivo))).toEqual([])
  })
})
