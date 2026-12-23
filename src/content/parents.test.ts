import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { PARENTS_INTRO, PARENTS_SECTIONS } from './parents'

describe('para pais e responsáveis', () => {
  it('diz em poucas seções o que o app guarda, que temas aparecem e com quem falar', () => {
    expect(PARENTS_SECTIONS.length).toBeGreaterThanOrEqual(5)
    expect(PARENTS_SECTIONS.length).toBeLessThanOrEqual(9)
  })

  it('textos no padrão da casa', () => {
    const problems = [
      ...copyProblems(PARENTS_INTRO, { min: 40, max: 260 }),
      ...PARENTS_SECTIONS.flatMap((section) => [...copyProblems(section.titulo, { min: 4, max: 60 }), ...section.paragrafos.flatMap((paragraph) => copyProblems(paragraph, { min: 20, max: 420 }))]),
    ]
    expect(problems).toEqual([])
  })
})
