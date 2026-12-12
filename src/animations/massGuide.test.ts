import { describe, expect, it } from 'vitest'
import { MASS_PARTS } from '../missal'
import { chapterAt } from './choreography'
import { DURATION, STAGES, WINDOWS, massGuide, stageIndexAt } from './massGuidePose'
import { KNEELER_TOP } from './pewPoses'
import { KNEE_RADIUS, legJoints } from './body'

describe('a Missa parte por parte', () => {
  it('tem uma cena para cada parte do roteiro, na mesma ordem e com a mesma postura', () => {
    expect(STAGES.map((s) => s.id)).toEqual(MASS_PARTS.map((p) => p.id))
    expect(STAGES.map((s) => s.postura)).toEqual(MASS_PARTS.map((p) => p.postura))
  })

  it('os capítulos levam ao início de cada parte', () => {
    const guide = massGuide('#5b3a7e')
    expect(guide.chapters).toHaveLength(STAGES.length)
    guide.chapters!.forEach((start, i) => {
      expect(stageIndexAt(start + 0.01)).toBe(i)
      expect(chapterAt(guide.chapters!, DURATION, start + 0.01)).toBe(i)
    })
  })

  it('o fiel termina cada parte na postura certa', () => {
    const guide = massGuide()
    for (const w of WINDOWS) {
      if (w.stage.comunhao) continue
      const body = guide.frame(w.end - 0.05).actors[0]!
      if (w.stage.postura === 'de pé') expect(body.hipY).toBeGreaterThan(0.9)
      if (w.stage.postura === 'sentado') expect(body.hipY).toBeLessThan(0.56)
      if (w.stage.postura === 'de joelhos') expect(legJoints(body, 'left').knee.y).toBeCloseTo(KNEELER_TOP + KNEE_RADIUS, 2)
    }
  })

  it('a Hóstia aparece na elevação e a casula usa a cor pedida', () => {
    const consagracao = WINDOWS.find((w) => w.stage.id === 'consagracao')!
    const frame = massGuide('#a8302b').frame((consagracao.pew + consagracao.end) / 2)
    expect(frame.hostVisible).toBe(true)
    expect(frame.vestment).toBe('#a8302b')
    expect(frame.actors[1]!.rightArm.upper.y).toBeGreaterThan(0)
  })

  it('só há leitor no ambão nas leituras e nas preces', () => {
    const withLector = WINDOWS.filter((w) => massGuide().frame(w.pew + 1).actors[2] !== null).map((w) => w.stage.id)
    expect(withLector).toEqual(['primeira-leitura', 'salmo', 'segunda-leitura', 'oracao-dos-fieis', 'comunhao'])
  })

  it('a pausa mostra a postura já assentada', () => {
    const guide = massGuide()
    const gloria = WINDOWS.find((w) => w.stage.id === 'primeira-leitura')!
    const body = guide.frame(guide.stillAt!(gloria.start)).actors[0]!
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
