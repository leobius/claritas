import { describe, expect, it } from 'vitest'
import { VESTMENT_HEX, vestmentOn } from './vestments'

describe('a cor das animações segue o calendário litúrgico', () => {
  it.each([
    ['2026-12-13', 'rosa', 'domingo Gaudete'],
    ['2026-12-23', 'roxo', 'Advento'],
    ['2026-12-24', 'roxo', 'último dia do Advento'],
    ['2026-12-25', 'branco', 'Natal'],
    ['2026-12-26', 'vermelho', 'Santo Estêvão'],
    ['2027-01-10', 'branco', 'Batismo do Senhor'],
    ['2027-01-11', 'verde', 'Tempo Comum'],
    ['2027-02-10', 'roxo', 'Quarta-feira de Cinzas'],
    ['2027-03-26', 'vermelho', 'Sexta-feira Santa'],
    ['2027-03-28', 'branco', 'Páscoa'],
    ['2027-05-16', 'vermelho', 'Pentecostes'],
  ] as const)('em %s a cor é %s: %s', (...[day, color]) => {
    expect(vestmentOn(day)).toBe(VESTMENT_HEX[color])
  })
})

it('na confissão a estola é sempre roxa e o altar fica com a cor do dia', async () => {
  const { confession } = await import('./confessionPose')
  const frame = confession.frame(3)
  expect(frame.stole).toBe(VESTMENT_HEX.roxo)
  expect(frame.vestment).toBeUndefined()
})
