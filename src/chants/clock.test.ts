import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { clockTime, spokenTime } from './clock'
import { FAILURE_TEXT } from './failure'

describe('o tempo da gravação', () => {
  it('na tela, em minutos e segundos', () => {
    expect([0, 9.9, 42, 147, 600, -1].map(clockTime)).toEqual(['0:00', '0:09', '0:42', '2:27', '10:00', '0:00'])
  })

  it('para quem ouve a tela, por extenso', () => {
    expect([0, 1, 42, 60, 147].map(spokenTime)).toEqual(['0 segundos', '1 segundo', '42 segundos', '1 minuto', '2 minutos e 27 segundos'])
  })
})

it('os avisos de falha cabem no tocador e dizem o que fazer', () => {
  for (const text of Object.values(FAILURE_TEXT)) {
    expect(copyProblems(text, { max: 30 })).toEqual([])
    expect(text).toMatch(/Tente de novo\.$/)
  }
})
