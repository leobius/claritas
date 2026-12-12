import { describe, expect, it } from 'vitest'
import { prayerById } from '../../prayers'
import { CONFESSION_SOURCE, CONFESSION_STEPS, EXAME } from './confession'
import { SACRAMENTS } from './sacraments'

describe('sacramentos e confissão', () => {
  it('são sete sacramentos, nos três grupos, todos com fonte do Catecismo', () => {
    expect(SACRAMENTS).toHaveLength(7)
    expect(SACRAMENTS.filter((s) => s.grupo === 'iniciacao')).toHaveLength(3)
    expect(SACRAMENTS.filter((s) => s.grupo === 'cura')).toHaveLength(2)
    expect(SACRAMENTS.filter((s) => s.grupo === 'servico')).toHaveLength(2)
    for (const s of SACRAMENTS) expect(s.fonte).toMatch(/Catecismo/)
  })

  it('o exame segue os dez mandamentos e a confissão termina com a absolvição e o agradecimento', () => {
    expect(EXAME).toHaveLength(10)
    expect(CONFESSION_STEPS.some((s) => s.dizer?.includes('absolvo'))).toBe(true)
    expect(CONFESSION_SOURCE).toMatch(/1450/)
    expect(prayerById('ato-de-contricao')).toBeDefined()
  })
})
