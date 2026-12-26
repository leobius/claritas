import { describe, expect, it } from 'vitest'
import { ageOn, isOldEnough } from './age'

describe('idade para ter conta', () => {
  it('conta os anos completos, no dia do aniversário e na véspera', () => {
    expect(ageOn('2011-01-02', '2027-01-02')).toBe(16)
    expect(ageOn('2011-01-03', '2027-01-02')).toBe(15)
    expect(isOldEnough('2011-01-02', '2027-01-02')).toBe(true)
    expect(isOldEnough('2011-01-03', '2027-01-02')).toBe(false)
  })

  it('acerta quem nasceu em 29 de fevereiro', () => {
    expect(isOldEnough('2012-02-29', '2028-02-28')).toBe(false)
    expect(isOldEnough('2012-02-29', '2028-02-29')).toBe(true)
    expect(ageOn('2012-02-29', '2027-03-01')).toBe(15)
  })

  it('recusa data que não existe, no futuro ou impossível', () => {
    for (const wrong of ['', '2010-02-30', '2010-13-01', '10/05/2000', '2030-01-01', '1800-01-01']) {
      expect(ageOn(wrong, '2027-01-02'), wrong).toBeNull()
      expect(isOldEnough(wrong, '2027-01-02'), wrong).toBe(false)
    }
  })
})
