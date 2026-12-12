import { describe, expect, it } from 'vitest'
import { ANKLE_HEIGHT, KNEE_RADIUS, legJoints } from './body'
import { CYCLE_SECONDS, KNEEL_TIME, bodyAt, genuflection } from './genuflectionPose'

const FLOOR = 0.01

function samples(from: number, to: number, step = 0.05): number[] {
  const out: number[] = []
  for (let t = from; t <= to; t += step) out.push(t)
  return out
}

describe('genuflexão', () => {
  it('apoia o joelho direito no chão', () => {
    expect(legJoints(bodyAt(KNEEL_TIME), 'right').knee.y).toBeCloseTo(KNEE_RADIUS, 2)
  })

  it('mantém o pé esquerdo plantado durante toda a genuflexão', () => {
    const start = legJoints(bodyAt(3.0), 'left').ankle
    for (const t of samples(3.0, 8.5)) {
      const ankle = legJoints(bodyAt(t), 'left').ankle
      expect(Math.abs(ankle.y - ANKLE_HEIGHT)).toBeLessThan(FLOOR)
      expect(Math.abs(ankle.z - start.z)).toBeLessThan(FLOOR)
    }
  })

  it('mantém o tronco ereto ao ajoelhar', () => {
    expect(bodyAt(KNEEL_TIME).torsoPitch).toBeCloseTo(0, 3)
    for (const t of samples(3.4, 8)) expect(Math.abs(bodyAt(t).torsoPitch)).toBeLessThan(0.05)
  })

  it('os pés nunca atravessam o chão durante o ciclo', () => {
    for (const t of samples(0, CYCLE_SECONDS)) {
      const pose = bodyAt(t)
      expect(legJoints(pose, 'left').ankle.y).toBeGreaterThan(ANKLE_HEIGHT - FLOOR)
      expect(legJoints(pose, 'right').ankle.y).toBeGreaterThan(ANKLE_HEIGHT - FLOOR)
    }
  })

  it('caminha para a frente, balançando os braços, e junta as mãos antes de ajoelhar', () => {
    expect(bodyAt(3.2).along).toBeGreaterThan(bodyAt(0).along + 1)
    expect(Math.abs(bodyAt(1.2).leftArm.upper.z - bodyAt(1.2).rightArm.upper.z)).toBeGreaterThan(0.1)
    expect(bodyAt(KNEEL_TIME).leftArm.fore.y).toBeGreaterThan(0)
  })

  it('transfere o peso ao caminhar', () => {
    const shifts = samples(0.5, 2.8).map((t) => bodyAt(t).sway)
    expect(Math.min(...shifts)).toBeLessThan(-0.02)
    expect(Math.max(...shifts)).toBeGreaterThan(0.02)
  })

  it('inclina a cabeça depois de levantar e esmaece só na troca de ciclo', () => {
    expect(bodyAt(9.5).headPitch).toBeGreaterThan(0.5)
    expect(genuflection.frame(0).fade).toBe(1)
    expect(genuflection.frame(KNEEL_TIME).fade).toBe(0)
  })

  it('tem legendas sincronizadas', () => {
    expect(genuflection.caption(KNEEL_TIME)).toMatch(/joelho direito/)
  })
})
