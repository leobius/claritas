import { describe, expect, it } from 'vitest'
import { hangingHand, prayingHand, solveArm, vec } from './body'
import { joinedAmount, posedArms } from './joinedHands'

describe('mãos juntas', () => {
  const praying = [solveArm(1, prayingHand(1)), solveArm(-1, prayingHand(-1))] as const

  it('reconhece as mãos em oração', () => {
    expect(joinedAmount(...praying)).toBeCloseTo(1)
  })

  it('não junta as mãos soltas nem as que se encontram no ventre', () => {
    expect(joinedAmount(solveArm(1, hangingHand(1)), solveArm(-1, hangingHand(-1)))).toBe(0)
    expect(joinedAmount(solveArm(1, vec(0.02, 0.13, 0.16)), solveArm(-1, vec(0, 0.13, 0.14)))).toBe(0)
  })

  it('aponta os dedos das duas mãos para o alto, espelhadas', () => {
    const [left, right] = posedArms(...praying)
    expect(left.hand.y).toBeGreaterThan(0.6)
    expect(left.hand.y).toBeCloseTo(right.hand.y)
    expect(left.fore.x).toBeCloseTo(-right.fore.x)
  })

  it('deixa o braço como estava quando as mãos estão separadas', () => {
    const arm = solveArm(1, hangingHand(1))
    const [left] = posedArms(arm, solveArm(-1, hangingHand(-1)))
    expect(left.upper).toEqual(arm.upper)
    expect(left.hand).toEqual(arm.fore)
  })
})
