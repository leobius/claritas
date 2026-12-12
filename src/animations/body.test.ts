import { describe, expect, it } from 'vitest'
import { distance, fingertip, legJoints, makeBody, solveArm, solveLeg, vec } from './body'
import { sampleKeys } from './motion'

describe('cinemática', () => {
  it('a perna alcança o alvo do tornozelo', () => {
    const leg = solveLeg({ z: 0, y: 0.8 }, { z: 0.2, y: 0.1 })
    const body = makeBody({ along: 0, hipY: 0.8, leftAnkle: { z: 0.2, y: 0.1 }, rightAnkle: { z: 0.2, y: 0.1 }, leftHand: vec(0.2, 0, 0.1), rightHand: vec(-0.2, 0, 0.1) })
    expect(body.left.hip).toBeCloseTo(leg.hip)
    const ankle = legJoints(body, 'left').ankle
    expect(ankle.z).toBeCloseTo(0.2, 4)
    expect(ankle.y).toBeCloseTo(0.1, 4)
  })

  it('o braço leva a ponta dos dedos ao alvo, com o cotovelo à frente, sem subir acima do ombro', () => {
    const target = vec(0, 0.69, 0.12)
    const arm = solveArm(-1, target)
    expect(distance(fingertip(arm, -1), target)).toBeLessThan(1e-3)
    expect(arm.upper.y).toBeLessThan(0.1)
    expect(arm.upper.z).toBeGreaterThan(0)
  })

  it('interpola quadros-chave com suavização', () => {
    const keys = [
      [0, 0],
      [1, 10],
    ] as const
    expect(sampleKeys(keys, -1)).toBe(0)
    expect(sampleKeys(keys, 0.5)).toBeCloseTo(5)
    expect(sampleKeys(keys, 2)).toBe(10)
  })
})
