import { describe, expect, it } from 'vitest'
import { prayerById } from '../prayers'
import { copyProblems } from '../text/copyCheck'
import { CHAPTERS, customById, CUSTOMS } from './index'
import { customsOfSeason, SEASONS } from './season'

const LECTURE = /\b(que tal|bora|galera|você sabia|já parou para pensar|os jovens de hoje|scroll|curtidas|seguidores|redes sociais)\b/i

describe('costumes e tradições', () => {
  it('cada costume aparece uma vez, com fonte ligada, e todo capítulo tem costumes', () => {
    const ids = CUSTOMS.map(({ id }) => id)
    expect(new Set(ids).size).toBe(ids.length)
    CUSTOMS.forEach(({ id, fontes, comoFazer }) => {
      expect(fontes.length, id).toBeGreaterThanOrEqual(2)
      fontes.forEach((source) => expect(source, id).toMatch(/https:\/\/\S+$/))
      expect(comoFazer.length, id).toBeGreaterThanOrEqual(3)
      expect(comoFazer.length, id).toBeLessThanOrEqual(5)
    })
    CHAPTERS.forEach(({ id, costumes }) => expect(costumes.length, id).toBeGreaterThan(0))
  })

  it('textos no padrão da casa, sem falar de cima para o jovem', () => {
    const problems = CUSTOMS.flatMap((custom) => [
      ...copyProblems(custom.nome, { min: 4, max: 48 }),
      ...copyProblems(custom.quando, { min: 6, max: 70 }),
      ...copyProblems(custom.chamada, { min: 40, max: 120 }),
      ...copyProblems(custom.oQueE, { min: 150, max: 420 }),
      ...copyProblems(custom.deOndeVem, { min: 150, max: 440 }),
      ...custom.comoFazer.flatMap((step) => copyProblems(step, { min: 20, max: 200 })),
      ...copyProblems(custom.perguntaAosAvos, { min: 20, max: 110 }),
      ...[custom.noSeuDia, custom.cuidado, custom.ondeVive].flatMap((text) => (text ? copyProblems(text, { min: 20, max: 330 }) : [])),
    ])
    expect(problems).toEqual([])
    CUSTOMS.forEach((custom) => expect(JSON.stringify(custom)).not.toMatch(LECTURE))
    CUSTOMS.forEach(({ perguntaAosAvos }) => expect(perguntaAosAvos).toContain('?'))
  })

  it('a oração indicada existe', () => {
    CUSTOMS.forEach(({ id, oracaoId }) => oracaoId && expect(prayerById(oracaoId), id).toBeDefined())
  })
})

describe('costumes desta época', () => {
  const ids = (key: string) => customsOfSeason(key).map(({ id }) => id)

  it('toda época aponta para um costume que existe', () => {
    Object.keys(SEASONS).forEach((id) => expect(customById(id), id).toBeDefined())
  })

  it('segue o calendário, inclusive na virada do ano', () => {
    expect(ids('2026-12-23')).toEqual(expect.arrayContaining(['missa-do-galo', 'montar-o-presepio', 'pastoril-e-lapinha']))
    expect(ids('2026-12-31')).toContain('folia-de-reis')
    expect(ids('2027-01-05')).toEqual(expect.arrayContaining(['folia-de-reis', 'bencao-das-casas-na-epifania']))
    expect(ids('2027-01-10')).toEqual([])
    expect(ids('2027-06-23')).toContain('fogueira-e-mastro-de-sao-joao')
    expect(ids('2027-08-20')).toEqual(['quaresma-de-sao-miguel'])
  })

  it('acompanha a data da Páscoa', () => {
    expect(ids('2027-03-27')).toContain('malhacao-do-judas')
    expect(ids('2027-03-29')).not.toContain('malhacao-do-judas')
    expect(ids('2027-05-27')).toContain('tapetes-de-corpus-christi')
    expect(ids('2028-04-15')).toContain('malhacao-do-judas')
    expect(ids('2027-02-07')).toContain('quarenta-horas')
    expect(ids('2027-03-25')).toEqual(expect.arrayContaining(['visita-as-sete-igrejas', 'oficio-de-trevas']))
    expect(ids('2027-03-27')).not.toContain('visita-as-sete-igrejas')
  })

  it('o que acaba primeiro vem primeiro', () => {
    expect(ids('2026-12-24')[0]).toBe('missa-do-galo')
  })
})
