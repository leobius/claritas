import { describe, expect, it } from 'vitest'
import { addDays, fromIsoKey, isoKey, utc } from '../liturgy/dates'
import { coverOfDay, featuredCover } from './featured'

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
