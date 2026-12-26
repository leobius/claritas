import { expect, it } from 'vitest'
import { wholeResponse } from './response'

const written = (line: string) => wholeResponse(line).replaceAll('\u00a0', '_')

it('a resposta da ladainha nunca se parte no meio da linha', () => {
  expect(written('Santa Virgem das virgens, rogai por nós.')).toBe('Santa Virgem das virgens, rogai_por_nós.')
  expect(written('Sancta Virgo virginum, ora pro nobis.')).toBe('Sancta Virgo virginum, ora_pro_nobis.')
  expect(written('Rogai por nós, santa Mãe de Deus.')).toBe('Rogai por nós, santa Mãe de Deus.')
})
