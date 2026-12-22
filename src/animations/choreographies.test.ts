import { describe, expect, it } from 'vitest'
import { ANKLE_HEIGHT, KNEE_RADIUS, distance, fingertip, legJoints } from './body'
import { DEEP_BOW, DEEP_TIME, HEAD_TIME, bodyAt as bowAt, bows } from './bowPose'
import { MAIN_TIMES, communion, hostVisibleAt } from './communionPose'
import { TIMES, massPostures } from './massPosturesPose'
import { KNEELER_TOP } from './pewPoses'
import { HOLDS, TOUCH, bodyAt as crossAt, rightHandAt, signOfCross, trailAt } from './signOfCrossPose'

const FLOOR = 0.012

function samples(duration: number, step = 0.05): number[] {
  const out: number[] = []
  for (let t = 0; t < duration; t += step) out.push(t)
  return out
}

describe('sinal da cruz', () => {
  it('toca testa, ventre, ombro esquerdo e ombro direito, nessa ordem', () => {
    const order = [
      [HOLDS.forehead, TOUCH.forehead],
      [HOLDS.belly, TOUCH.belly],
      [HOLDS.leftShoulder, TOUCH.leftShoulder],
      [HOLDS.rightShoulder, TOUCH.rightShoulder],
    ] as const
    for (const [t, target] of order) expect(distance(fingertip(crossAt(t).rightArm, -1), target)).toBeLessThan(0.02)
    expect(HOLDS.leftShoulder).toBeLessThan(HOLDS.rightShoulder)
    expect(TOUCH.leftShoulder.x).toBeGreaterThan(0)
  })

  it('a mão não atravessa o rosto entre a testa e o ventre', () => {
    expect(rightHandAt((HOLDS.forehead + HOLDS.belly) / 2 + 0.3).z).toBeGreaterThan(0.13)
  })

  it('sincroniza as palavras com os gestos', () => {
    expect(signOfCross.caption(HOLDS.forehead)).toBe('Em nome do Pai')
    expect(signOfCross.caption(HOLDS.belly)).toBe('e do Filho')
    expect(signOfCross.caption(HOLDS.leftShoulder)).toBe('e do Espírito')
    expect(signOfCross.caption(HOLDS.rightShoulder)).toBe('Santo.')
    expect(signOfCross.caption(HOLDS.amen)).toBe('Amém.')
  })
})

describe('rastro de luz do sinal da cruz', () => {
  const heights = (t: number) => trailAt(t).points.map((p) => p.y)

  it('desenha a haste e depois os braços da cruz, e se apaga no fim', () => {
    expect(trailAt(HOLDS.forehead).points).toHaveLength(0)
    const upright = trailAt(HOLDS.belly).points
    expect(upright.every((p) => p.x === 0)).toBe(true)
    expect(Math.max(...heights(HOLDS.belly)) - Math.min(...heights(HOLDS.belly))).toBeGreaterThan(0.5)
    const cross = trailAt(HOLDS.rightShoulder).points
    expect(cross.length).toBeGreaterThan(upright.length)
    expect(cross[upright.length].x).toBeGreaterThan(0)
    expect(cross.at(-1)!.x).toBeLessThan(0)
    expect(trailAt(HOLDS.rightShoulder).glow).toBe(1)
    expect(trailAt(9.5).glow).toBe(0)
  })
})

describe('posturas na Missa', () => {
  const body = (t: number) => massPostures.frame(t).actors[0]!

  it('fica de pé, senta e ajoelha no genuflexório', () => {
    expect(body(TIMES.stand).hipY).toBeGreaterThan(0.9)
    expect(body(TIMES.sit).hipY).toBeLessThan(0.56)
    for (const side of ['left', 'right'] as const) expect(legJoints(body(TIMES.kneel), side).knee.y).toBeCloseTo(KNEELER_TOP + KNEE_RADIUS, 2)
    expect(body(TIMES.standAgain).hipY).toBeGreaterThan(0.9)
  })

  it('mostra quando cada postura acontece', () => {
    expect(massPostures.caption(TIMES.sit)).toMatch(/^Sentado/)
    expect(massPostures.caption(TIMES.kneel)).toMatch(/^De joelhos/)
    expect(massPostures.caption(TIMES.standAgain)).toMatch(/Pai-Nosso/)
  })
})

describe('inclinações', () => {
  it('faz a inclinação profunda a partir da cintura, com os pés no chão', () => {
    const deep = bowAt(DEEP_TIME)
    expect(deep.torsoPitch).toBeCloseTo(DEEP_BOW)
    expect(legJoints(deep, 'left').ankle.y).toBeCloseTo(ANKLE_HEIGHT, 2)
    expect(deep.along).toBeLessThan(bowAt(0).along)
  })

  it('ao nome de Jesus inclina só a cabeça', () => {
    const head = bowAt(HEAD_TIME)
    expect(head.headPitch).toBeGreaterThan(0.4)
    expect(head.torsoPitch).toBeCloseTo(0)
    expect(bows.caption(HEAD_TIME)).toMatch(/Jesus/)
  })
})

describe('comunhão', () => {
  it('os pés de quem caminha nunca atravessam o chão', () => {
    for (const t of samples(communion.duration)) {
      for (const actor of communion.frame(t).actors) {
        if (!actor) continue
        expect(legJoints(actor, 'left').ankle.y).toBeGreaterThan(ANKLE_HEIGHT - FLOOR)
      }
    }
  })

  it('inclina a cabeça antes de receber e recebe com a cabeça levemente para trás', () => {
    expect(communion.frame(MAIN_TIMES.bow).actors[0]!.headPitch).toBeGreaterThan(0.3)
    expect(communion.frame(MAIN_TIMES.receive).actors[0]!.headPitch).toBeLessThan(0)
    expect(MAIN_TIMES.bow).toBeLessThan(MAIN_TIMES.receive)
  })

  it('a hóstia some da mão do sacerdote ao ser dada', () => {
    expect(hostVisibleAt(MAIN_TIMES.receive - 0.5)).toBe(true)
    expect(hostVisibleAt(MAIN_TIMES.receive + 0.3)).toBe(false)
  })

  it('termina ajoelhado no banco, em ação de graças', () => {
    const kneeling = communion.frame(MAIN_TIMES.cut + 1).actors[0]!
    expect(legJoints(kneeling, 'right').knee.y).toBeCloseTo(KNEELER_TOP + KNEE_RADIUS, 2)
    expect(communion.caption(MAIN_TIMES.cut + 1)).toMatch(/ação de graças/)
    expect(communion.frame(MAIN_TIMES.cut).fade).toBeGreaterThan(0.9)
  })
})

describe('comunhão de joelhos', () => {
  it('recebe ajoelhado, com os joelhos no chão', () => {
    const body = communion.frame(MAIN_TIMES.receive).actors[0]!
    for (const side of ['left', 'right'] as const) expect(legJoints(body, side).knee.y).toBeCloseTo(KNEE_RADIUS, 1)
    expect(body.hipY).toBeLessThan(0.55)
  })

  it('o sacerdote se inclina e a mão desce até quem está de joelhos', () => {
    const priest = communion.frame(MAIN_TIMES.receive - 0.2).actors[2]!
    expect(priest.torsoPitch).toBeGreaterThan(0.15)
    expect(communion.caption(MAIN_TIMES.receive - 1.5)).toMatch(/joelhos/)
  })
})
