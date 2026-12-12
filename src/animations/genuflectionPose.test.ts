import { describe, expect, it } from 'vitest'
import { kneelAmount, poseAt } from './genuflectionPose'

const SEGMENT = 0.45

describe('genuflexão', () => {
  it('começa e termina de pé', () => {
    expect(kneelAmount(0)).toBe(0)
    expect(kneelAmount(5.5)).toBe(0)
    expect(kneelAmount(3)).toBe(1)
  })

  it('apoia o joelho direito no chão e mantém o pé esquerdo no chão', () => {
    const pose = poseAt(1)
    const rightKneeY = pose.hipY - SEGMENT * Math.cos(pose.rightThigh)
    const leftKneeY = pose.hipY - SEGMENT * Math.cos(pose.leftThigh)
    const leftFootY = leftKneeY - SEGMENT * Math.cos(pose.leftThigh + pose.leftKnee)
    expect(rightKneeY).toBeLessThan(0.1)
    expect(Math.abs(leftFootY)).toBeLessThan(0.05)
  })

  it('fica ereto quando de pé', () => {
    const pose = poseAt(0)
    expect(pose.leftThigh).toBeCloseTo(0)
    expect(pose.rightKnee).toBeCloseTo(0)
  })
})
