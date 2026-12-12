import { describe, expect, it } from 'vitest'
import {
  ANKLE_HEIGHT,
  CYCLE_SECONDS,
  KNEE_RADIUS,
  KNEEL_TIME,
  fadeAt,
  legJoints,
  poseAt,
  sampleKeys,
  solveLeg,
} from './genuflectionPose'

const FLOOR_TOLERANCE = 0.01

function samples(from: number, to: number, step = 0.05): number[] {
  const out: number[] = []
  for (let t = from; t <= to; t += step) out.push(t)
  return out
}

describe('genuflexão', () => {
  it('apoia o joelho direito no chão', () => {
    const knee = legJoints(poseAt(KNEEL_TIME), 'right').knee
    expect(knee.y).toBeCloseTo(KNEE_RADIUS, 2)
  })

  it('mantém o pé esquerdo plantado durante toda a genuflexão', () => {
    const start = legJoints(poseAt(3.2), 'left').ankle
    for (const t of samples(3.2, 8)) {
      const ankle = legJoints(poseAt(t), 'left').ankle
      expect(Math.abs(ankle.y - ANKLE_HEIGHT)).toBeLessThan(FLOOR_TOLERANCE)
      expect(Math.abs(ankle.z - start.z)).toBeLessThan(FLOOR_TOLERANCE)
    }
  })

  it('mantém o tronco ereto ao ajoelhar', () => {
    for (const t of samples(3.4, 7.3)) expect(Math.abs(poseAt(t).torsoPitch)).toBeLessThan(0.01)
  })

  it('o quadril desce até a altura do joelho apoiado', () => {
    const pose = poseAt(KNEEL_TIME)
    const right = legJoints(pose, 'right')
    expect(Math.abs(right.knee.z - right.hip.z)).toBeLessThan(0.05)
    expect(pose.hipY).toBeLessThan(0.55)
  })

  it('nenhum pé atravessa o chão', () => {
    for (const t of samples(0, CYCLE_SECONDS)) {
      const pose = poseAt(t)
      expect(legJoints(pose, 'left').ankle.y).toBeGreaterThan(ANKLE_HEIGHT - FLOOR_TOLERANCE)
      expect(legJoints(pose, 'right').ankle.y).toBeGreaterThan(ANKLE_HEIGHT - FLOOR_TOLERANCE)
    }
  })

  it('caminha para a frente e começa e termina de pé com as pernas retas', () => {
    expect(poseAt(3.2).rootZ).toBeGreaterThan(poseAt(0).rootZ + 1)
    for (const t of [0, 9.5]) {
      const pose = poseAt(t)
      expect(pose.left.knee).toBeLessThan(0.3)
      expect(pose.right.knee).toBeLessThan(0.3)
    }
  })

  it('inclina a cabeça depois de levantar', () => {
    expect(poseAt(8.7).headPitch).toBeGreaterThan(0.4)
    expect(poseAt(0).headPitch).toBe(0)
  })

  it('o ciclo se repete', () => {
    expect(poseAt(KNEEL_TIME + CYCLE_SECONDS).hipY).toBeCloseTo(poseAt(KNEEL_TIME).hipY)
  })

  it('esmaece apenas na troca de ciclo', () => {
    expect(fadeAt(0)).toBe(1)
    expect(fadeAt(KNEEL_TIME)).toBe(0)
    expect(fadeAt(CYCLE_SECONDS - 0.01)).toBeGreaterThan(0.9)
  })
})

describe('cinemática', () => {
  it('a perna alcança o alvo do tornozelo', () => {
    const hip = { z: 0, y: 0.8 }
    const target = { z: 0.2, y: 0.1 }
    const leg = solveLeg(hip, target)
    const ankle = legJoints(
      { rootZ: 0, hipY: 0.8, torsoPitch: 0, headPitch: 0, left: { ...leg, foot: 0 }, right: { ...leg, foot: 0 } },
      'left',
    ).ankle
    expect(ankle.z).toBeCloseTo(target.z, 4)
    expect(ankle.y).toBeCloseTo(target.y, 4)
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
