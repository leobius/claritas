import { describe, expect, it } from 'vitest'
import { shiftMonth } from './month'

describe('shiftMonth', () => {
  it('avança e volta atravessando a virada do ano', () => {
    expect(shiftMonth({ year: 2026, month: 12 }, 1)).toEqual({ year: 2027, month: 1 })
    expect(shiftMonth({ year: 2027, month: 1 }, -1)).toEqual({ year: 2026, month: 12 })
    expect(shiftMonth({ year: 2027, month: 5 }, 0)).toEqual({ year: 2027, month: 5 })
  })
})
