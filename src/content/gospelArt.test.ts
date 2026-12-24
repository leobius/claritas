import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../liturgy/calendar'
import { addDays, fromIsoKey } from '../liturgy/dates'
import { GOSPEL_ART } from './art/evangelhos'
import { dayCard } from './dayCard'
import { hasOwnPainting, PAINTING_TITLES, paintingForDay } from './gospelArt'

/** Do 1º domingo do Advento de 2026 à véspera do de 2029: os anos A, B e C inteiros. */
const THREE_YEARS = 1099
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

  it('as antífonas do Ó mostram a cena que se lê no dia', () => {
    const artOf = (key: string) => dayCard(liturgicalDay(fromIsoKey(key))).arte?.titulo
    expect(artOf('2027-12-18')).toBe('O sonho de São José')
    expect(artOf('2027-12-20')).toBe('A Anunciação')
    expect(artOf('2027-12-21')).toBe('A Visitação')
    expect(artOf('2027-12-22')).toBe('O Magnificat')
    expect(artOf('2027-12-23')).toBe('Zacarias escreve o nome do filho (Capela Tornabuoni)')
  })

  it('no Tempo Comum, quem não tem pintura própria não recebe a cena de outro Evangelho', () => {
    const { montanha, pastor, semeador, luz, angelus } = GOSPEL_ART
    const general = new Set([montanha, pastor, semeador, luz, angelus])
    const borrowed = DAYS.filter((day) => day.season === 'comum' && !dayCard(day).destaque && !hasOwnPainting(dayCard(day).titulo))
    expect(borrowed.length).toBeGreaterThan(0)
    for (const day of borrowed) expect(general.has(paintingForDay(day, dayCard(day).titulo)), day.key).toBe(true)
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
