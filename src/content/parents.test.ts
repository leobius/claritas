import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { PARENTS_INTRO, parentsSections } from './parents'

const textOf = (hasCloud: boolean) => parentsSections(hasCloud).flatMap(({ paragrafos }) => paragrafos).join(' ')

describe('para pais e responsáveis', () => {
  it.each([false, true])('diz em poucas seções o que o app guarda, que temas aparecem e com quem falar (conta: %s)', (hasCloud) => {
    const sections = parentsSections(hasCloud)
    expect(sections.length).toBeGreaterThanOrEqual(5)
    expect(sections.length).toBeLessThanOrEqual(9)
    expect([
      ...copyProblems(PARENTS_INTRO, { min: 40, max: 260 }),
      ...sections.flatMap((section) => [...copyProblems(section.titulo, { min: 4, max: 60 }), ...section.paragrafos.flatMap((paragraph) => copyProblems(paragraph, { min: 20, max: 420 }))]),
    ]).toEqual([])
  })

  it('não promete que nada sai do aparelho quando há conta', () => {
    expect(textOf(false)).toContain('Não há conta')
    expect(textOf(false)).toContain('Ninguém responde do outro lado')
    expect(textOf(true)).not.toContain('Não há conta')
    expect(textOf(true)).not.toContain('Ninguém responde do outro lado')
    expect(textOf(true)).toContain('Sem conta, tudo o que ele guarda fica só no aparelho')
    expect(textOf(true)).toContain('16 anos ou mais')
  })
})
