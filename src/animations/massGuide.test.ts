import { describe, expect, it } from 'vitest'
import { MASS_PARTS } from '../missal'
import { SEATS } from './assembly'
import { KNEE_RADIUS, legJoints } from './body'
import { chapterAt } from './choreography'
import { ALTAR_TOP } from './church/measures'
import { DURATION, STAGES, WINDOWS, massGuide, stageIndexAt } from './massGuidePose'
import { liftAt } from './mass/priest'
import { KNEELER_TOP } from './pewPoses'

const windowOf = (id: string) => WINDOWS.find((w) => w.stage.id === id)!

describe('a Missa parte por parte', () => {
  it('tem uma cena para cada parte do roteiro, na mesma ordem e com a mesma postura', () => {
    expect(STAGES.map((s) => s.id)).toEqual(MASS_PARTS.map((p) => p.id))
    expect(STAGES.map((s) => s.postura)).toEqual(MASS_PARTS.map((p) => p.postura))
  })

  it('os capítulos levam ao início de cada parte', () => {
    expect(massGuide.chapters).toHaveLength(STAGES.length)
    massGuide.chapters!.forEach((start, i) => {
      expect(stageIndexAt(start + 0.01)).toBe(i)
      expect(chapterAt(massGuide.chapters!, DURATION, start + 0.01)).toBe(i)
    })
  })

  it('duas partes seguidas nunca começam com o mesmo enquadramento', () => {
    STAGES.slice(1).forEach((stage, i) => {
      const opening = stage.cortes[0]?.plano
      if (opening) expect(opening, stage.id).not.toBe(STAGES[i].cortes[0]?.plano)
    })
  })

  it('a assembleia inteira termina cada parte na postura certa', () => {
    for (const w of WINDOWS) {
      if (w.stage.comunhao) continue
      const frame = massGuide.frame(w.end - 0.05)
      expect(frame.assembly).toHaveLength(SEATS.length)
      for (const body of [frame.actors[0]!, ...frame.assembly!.map((neighbor) => neighbor!.body)]) {
        if (w.stage.postura === 'de pé') expect(body.hipY).toBeGreaterThan(0.9)
        if (w.stage.postura === 'sentado') expect(body.hipY).toBeLessThan(0.56)
        if (w.stage.postura === 'de joelhos') expect(legJoints(body, 'left').knee.y).toBeCloseTo(KNEELER_TOP + KNEE_RADIUS, 2)
      }
    }
  })

  it('na consagração eleva a Hóstia e depois o cálice, e o coroinha se ajoelha', () => {
    const [host, chalice] = windowOf('consagracao').cuts
    const raisedAt = 3.6
    expect(liftAt(raisedAt)).toBe(1)
    const first = massGuide.frame(host.start + raisedAt)
    const second = massGuide.frame(chalice.start + raisedAt)
    expect(first.items!.find((item) => item.name === 'hostia')?.actor).toBe(1)
    expect(first.items!.find((item) => item.name === 'calice')?.at.y).toBeCloseTo(ALTAR_TOP, 1)
    expect(second.items!.find((item) => item.name === 'calice')?.actor).toBe(1)
    expect(second.items!.some((item) => item.name === 'hostia')).toBe(false)
    expect(first.glow!.amount).toBe(1)
    expect(first.vestment).toBeUndefined()
    expect(first.actors[1]!.rightArm.upper.y).toBeGreaterThan(0)
    expect(first.actors[3]!.hipY).toBeLessThan(0.9)
    expect(massGuide.caption(host.start + 1)).toMatch(/Corpo/)
    expect(massGuide.caption(chalice.start + 1)).toMatch(/Sangue/)
  })

  it('o cálice só está no altar durante a Liturgia Eucarística', () => {
    const has = (id: string) => massGuide.frame(windowOf(id).end - 0.6).items?.some((item) => item.name === 'calice') ?? false
    expect(has('gloria')).toBe(false)
    expect(has('homilia')).toBe(false)
    expect(has('prefacio')).toBe(true)
    expect(has('cordeiro-de-deus')).toBe(true)
    expect(has('bencao')).toBe(false)
  })

  it('só há leitor no ambão nas leituras e nas preces', () => {
    const readers = WINDOWS.filter((w) => !w.stage.comunhao && !w.stage.ofertas && massGuide.frame(w.end - 0.05).actors[2] !== null).map((w) => w.stage.id)
    expect(readers).toEqual(['primeira-leitura', 'salmo', 'segunda-leitura', 'oracao-dos-fieis'])
  })

  it('duas pessoas levam as oferendas pela nave', () => {
    const [carrying] = windowOf('apresentacao-das-oferendas').cuts
    const frame = massGuide.frame(carrying.start + 3)
    expect(frame.actors[2]).not.toBeNull()
    expect(frame.actors[4]).not.toBeNull()
    expect(massGuide.frame(carrying.end - 0.2).actors[2]!.z).toBeGreaterThan(frame.actors[2]!.z)
  })

  it('a pausa mostra a postura já assentada', () => {
    const body = massGuide.frame(massGuide.stillAt!(windowOf('primeira-leitura').start)).actors[0]!
    expect(body.hipY).toBeLessThan(0.56)
  })
})

describe('as cores litúrgicas', async () => {
  const { ORDER, CHAPTER, vestmentColors } = await import('./vestmentColorsPose')
  const { VESTMENT_HEX } = await import('./vestments')
  it('segue a mesma ordem das cores explicadas na tela', async () => {
    const { COLORS } = await import('../content/learn/liturgicalYear')
    expect(ORDER).toEqual(COLORS.map((c) => c.cor))
  })

  it('cada capítulo veste a casula de uma cor', () => {
    ORDER.forEach((color, i) => {
      expect(vestmentColors.frame(i * CHAPTER + 2).vestment).toBe(VESTMENT_HEX[color])
      expect(vestmentColors.chapters![i]).toBe(i * CHAPTER)
    })
  })
})
