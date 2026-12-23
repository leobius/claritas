import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { GOSPEL_ENCOUNTERS, gospelEncounterById, gospelFor } from '.'

const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/*.{jpg,webp}')).map((path) => path.split('/').at(-1)?.replace(/\.\w+$/, '')))

describe('pessoas que Jesus encontrou', () => {
  it('cada encontro tem pintura, referência e de 3 a 5 cenas', () => {
    const ids = GOSPEL_ENCOUNTERS.map((encounter) => encounter.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const encounter of GOSPEL_ENCOUNTERS) {
      expect(FILES.has(encounter.imagem), `${encounter.id}: ${encounter.imagem}`).toBe(true)
      expect(encounter.referencia, encounter.id).toMatch(/^(Mt|Mc|Lc|Jo) \d+,\d+/)
      expect(encounter.cenas.length, encounter.id).toBeGreaterThanOrEqual(3)
      expect(encounter.cenas.length, encounter.id).toBeLessThanOrEqual(5)
      expect(gospelEncounterById(encounter.id)).toBe(encounter)
    }
  })

  it('uma porta mostra o encontro com Jesus que fala dela, quando existe', () => {
    expect(gospelFor('me-arrependo')?.situacoes).toContain('me-arrependo')
    expect(gospelFor('curiosidade')).toBeUndefined()
  })

  it('textos no padrão da casa', () => {
    const problems = GOSPEL_ENCOUNTERS.flatMap((encounter) => [
      ...copyProblems(encounter.quem, { min: 3, max: 34 }),
      ...copyProblems(encounter.gancho, { min: 30, max: 110 }),
      ...copyProblems(encounter.onde, { min: 3, max: 40 }),
      ...copyProblems(encounter.virada, { min: 60, max: 230 }),
      ...copyProblems(encounter.palavra.texto, { min: 4, max: 170 }),
      ...copyProblems(encounter.oracao, { min: 20, max: 230 }),
      ...copyProblems(encounter.gesto, { min: 30, max: 160 }),
      ...encounter.cenas.flatMap((scene) => [...copyProblems(scene.rotulo, { min: 3, max: 30 }), ...copyProblems(scene.texto, { min: 50, max: 240 })]),
    ])
    expect(problems).toEqual([])
  })
})
