import { describe, expect, it } from 'vitest'
import { daysLeftLine, feastIn } from './countdown'

describe('contagem de dias para a festa', () => {
  it('fala como gente no dia e na véspera, e conta nos outros', () => {
    expect([0, 1, 2, 83].map(feastIn)).toEqual(['a festa é hoje', 'a festa é amanhã', 'festa em 2 dias', 'festa em 83 dias'])
    expect([0, 1, 2, 83].map(daysLeftLine)).toEqual(['A festa é hoje', 'A festa é amanhã', 'Faltam 2 dias para a festa', 'Faltam 83 dias para a festa'])
  })
})
