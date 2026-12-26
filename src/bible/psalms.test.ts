import { describe, expect, it } from 'vitest'
import { otherPsalmNumber } from './psalms'

describe('o outro número do salmo', () => {
  it('é o da numeração hebraica, usada em muitas Bíblias', () => {
    const expected: Readonly<Record<number, string>> = {
      9: 'Salmos 9 e 10',
      10: 'Salmo 11',
      22: 'Salmo 23',
      50: 'Salmo 51',
      90: 'Salmo 91',
      112: 'Salmo 113',
      113: 'Salmos 114 e 115',
      114: 'Salmo 116, do versículo 1 ao 9',
      115: 'Salmo 116, do versículo 10 ao 19',
      116: 'Salmo 117',
      118: 'Salmo 119',
      145: 'Salmo 146',
      146: 'Salmo 147, do versículo 1 ao 11',
      147: 'Salmo 147, do versículo 12 ao 20',
    }
    expect(Object.fromEntries(Object.keys(expected).map((psalm) => [psalm, otherPsalmNumber(Number(psalm))]))).toEqual(expected)
  })

  it('não aparece onde as duas numerações concordam', () => {
    expect([1, 8, 148, 150].map(otherPsalmNumber)).toEqual([undefined, undefined, undefined, undefined])
  })
})
