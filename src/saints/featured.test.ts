import { describe, expect, it } from 'vitest'
import { dayCard } from '../content/dayCard'
import { liturgicalDay } from '../liturgy/calendar'
import { addDays, fromIsoKey, isoKey, utc } from '../liturgy/dates'
import { coverOfCelebration, coverOfDay, featuredCover } from './featured'

const DAYS = Array.from({ length: 3 * 365 }, (_, day) => isoKey(addDays(utc(2026, 12, 1), day)))

describe('um santo para conhecer hoje', () => {
  it('no dia de um santo, é ele', () => {
    expect(featuredCover('2027-08-27')).toMatchObject({ id: 'santa-monica' })
    expect(featuredCover('2027-10-04')).toMatchObject({ id: 'sao-francisco-de-assis' })
  })

  it('todo dia tem alguém, e nos dias sem santo só entram os que servem de primeiro contato', () => {
    for (const key of DAYS) {
      const cover = featuredCover(key)
      expect(cover, key).toBeDefined()
      if (!coverOfDay(fromIsoKey(key))) expect(cover?.vitrine, key).toBe(true)
    }
  })

  it('é o mesmo para todos no mesmo dia, e não repete em dias seguidos', () => {
    for (const [index, key] of DAYS.entries()) {
      expect(featuredCover(key)).toBe(featuredCover(key))
      if (index > 0) expect(featuredCover(key)?.id, key).not.toBe(featuredCover(DAYS[index - 1])?.id)
    }
  })
})

describe('a frase embaixo do título do Hoje', () => {
  const leadOf = (key: string) => dayCard(liturgicalDay(fromIsoKey(key))).destaque

  it('é do santo que dá nome ao dia', () => {
    expect(coverOfCelebration(leadOf('2026-12-26'))).toMatchObject({ id: 'santo-estevao' })
  })

  it('numa festa do Senhor, a frase de outro santo da mesma data não aparece', () => {
    for (const key of ['2027-01-03', '2027-01-10', '2027-02-10', '2027-03-25', '2027-05-09', '2027-05-16']) {
      expect(leadOf(key), key).toBeDefined()
      expect(coverOfCelebration(leadOf(key)), key).toBeUndefined()
    }
  })
})
