import { describe, expect, it } from 'vitest'
import { saintById } from '../saints'
import { copyProblems } from '../text/copyCheck'
import { SACRED_IMAGES, SIGN_GROUPS, SIGNS, imagesWith, signsStillPossible } from '.'

describe('que imagem é esta', () => {
  it('toda imagem usa sinais que existem e leva a um santo que existe', () => {
    const signs = new Set(SIGNS.map((sign) => sign.id))
    expect(signs.size).toBe(SIGNS.length)
    for (const image of SACRED_IMAGES) {
      expect(image.sinais.length, image.id).toBeGreaterThanOrEqual(2)
      for (const sign of image.sinais) expect(signs.has(sign), `${image.id}: ${sign}`).toBe(true)
      if (image.saintId) expect(saintById(image.saintId), image.saintId).toBeDefined()
    }
  })

  it('todo sinal ajuda a achar pelo menos uma imagem, e nenhum par de sinais deixa mais de oito', () => {
    for (const sign of SIGNS) expect(imagesWith([sign.id]).length, sign.id).toBeGreaterThan(0)
    for (const image of SACRED_IMAGES) expect(imagesWith(image.sinais.slice(0, 2)).length, image.id).toBeLessThanOrEqual(8)
  })

  it('cada grupo cabe numa tela, sem parede de botões', () => {
    for (const { id } of SIGN_GROUPS) {
      const size = SIGNS.filter((sign) => sign.grupo === id).length
      expect(size, id).toBeGreaterThan(5)
      expect(size, id).toBeLessThanOrEqual(16)
    }
  })

  it('depois do primeiro sinal, só oferece sinais que ainda levam a alguém', () => {
    expect(imagesWith([])).toEqual([])
    expect(signsStillPossible([])).toEqual(SIGNS)
    for (const sign of SIGNS) {
      const next = signsStillPossible([sign.id])
      expect(next.map((s) => s.id)).toContain(sign.id)
    }
  })

  it('textos no padrão da casa', () => {
    const problems = [
      ...SIGNS.flatMap((sign) => copyProblems(sign.rotulo, { min: 2, max: 26 })),
      ...SACRED_IMAGES.flatMap((image) => [...copyProblems(image.nome, { min: 4, max: 60 }), ...copyProblems(image.comoE, { min: 20, max: 150 }), ...copyProblems(image.porque, { min: 20, max: 190 })]),
    ]
    expect(problems).toEqual([])
  })
})
