import { describe, expect, it } from 'vitest'
import { ROSARY_MYSTERIES, prayerById } from '../../prayers'
import { BEADS, rosaryWalk } from './rosaryWalk'

describe('o terço conta por conta', () => {
  const walk = rosaryWalk(ROSARY_MYSTERIES[0])

  it('tem 59 contas, cruz e medalha', () => {
    expect(BEADS.filter((b) => b.kind === 'pequena')).toHaveLength(53)
    expect(BEADS.filter((b) => b.kind === 'grande')).toHaveLength(6)
    expect(BEADS.filter((b) => b.kind === 'cruz')).toHaveLength(1)
  })

  it('reza 53 Ave-Marias, 6 Pai-Nossos e 6 Glórias', () => {
    const count = (id: string) => walk.filter((s) => s.prayerId === id).length
    expect(count('ave-maria')).toBe(53)
    expect(count('pai-nosso')).toBe(6)
    expect(count('gloria-ao-pai')).toBe(6)
    expect(count('salve-rainha')).toBe(1)
  })

  it('cada Ave-Maria das dezenas cai numa conta pequena, e cada Pai-Nosso numa grande', () => {
    for (const step of walk) {
      const kind = BEADS[step.bead].kind
      if (step.prayerId === 'ave-maria') expect(kind).toBe('pequena')
      if (step.prayerId === 'pai-nosso') expect(kind).toBe('grande')
    }
  })

  it('todas as orações existem no app e os cinco mistérios são anunciados em ordem', () => {
    for (const step of walk) if (step.prayerId) expect(prayerById(step.prayerId), step.prayerId).toBeDefined()
    const announced = walk.filter((s) => !s.prayerId)
    expect(announced.map((s) => s.misterio)).toEqual([0, 1, 2, 3, 4])
    expect(announced[0].titulo).toBe('Primeiro mistério gozoso')
  })

  it('agradece antes da Salve-Rainha, como se reza em casa', () => {
    const at = walk.findIndex(({ prayerId }) => prayerId === 'agradecimento-do-terco')
    expect(walk[at - 1].misterio).toBe(4)
    expect(walk[at + 1].prayerId).toBe('salve-rainha')
  })

  it('as contas não se sobrepõem', () => {
    for (const a of BEADS) for (const b of BEADS) if (a.id < b.id) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(9)
  })
})
