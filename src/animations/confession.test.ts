import { describe, expect, it } from 'vitest'
import { ANKLE_HEIGHT, KNEE_RADIUS, distance, fingertip, legJoints } from './body'
import { CONFESSIONAL } from './confessionalModel'
import { DURATION, TIMES, confession } from './confessionPose'

describe('confissão', () => {
  const at = (t: number) => confession.frame(t)

  it('o penitente fica de joelhos no genuflexório o tempo todo', () => {
    for (let t = 0; t < DURATION; t += 0.5) {
      const body = at(t).actors[0]!
      for (const side of ['left', 'right'] as const) {
        expect(legJoints(body, side).knee.y).toBeCloseTo(CONFESSIONAL.kneelerTop + KNEE_RADIUS, 2)
        expect(legJoints(body, side).ankle.y).toBeGreaterThan(ANKLE_HEIGHT - 0.012)
      }
    }
  })

  it('o padre fica sentado, de frente para a grade', () => {
    const priest = at(TIMES.sins).actors[1]!
    expect(priest.hipY).toBeLessThan(0.6)
    expect(priest.yaw).toBeCloseTo(-Math.PI / 2)
  })

  it('o padre estende a mão na absolvição e o penitente faz o sinal da cruz', () => {
    const rest = fingertip(at(TIMES.sins).actors[1]!.rightArm, -1)
    const absolving = fingertip(at(TIMES.absolution + 1.5).actors[1]!.rightArm, -1)
    expect(absolving.y).toBeGreaterThan(rest.y + 0.2)
    expect(distance(fingertip(at(TIMES.absolutionCross + 0.9).actors[0]!.rightArm, -1), { x: 0, y: 0.655, z: 0.115 })).toBeLessThan(0.05)
    expect(confession.caption(TIMES.absolutionCross + 0.5)).toMatch(/Amém/)
  })

  it('usa o confessionário na cena', () => {
    expect(confession.props).toContain('confessional')
  })
})
