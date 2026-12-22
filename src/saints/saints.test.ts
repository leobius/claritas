import { describe, expect, it } from 'vitest'
import { IMAGES } from '../content/images'
import { liturgicalDay } from '../liturgy/calendar'
import { FIXED_CELEBRATIONS } from '../liturgy/fixed'
import { fromIsoKey } from '../liturgy/dates'
import { fold } from '../text/fold'
import { SAINTS, saintForCelebration } from '.'

const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/*.jpg')).map((path) => path.replace('/public', '')))
const searchFor = (term: string) => SAINTS.filter((saint) => fold(`${saint.nome} ${saint.subtitulo}`).includes(fold(term))).map((saint) => saint.id)

describe('todos os santos', () => {
  it('cada um aparece uma vez só e tem um dia no calendário', () => {
    const ids = SAINTS.map((saint) => saint.id)
    const days = new Set(FIXED_CELEBRATIONS.map((celebration) => celebration.id))
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([])
    const devotional = SAINTS.filter((saint) => FIXED_CELEBRATIONS.some((c) => c.rank === 'devocao' && saint.celebrationIds.includes(c.id)))
    for (const saint of devotional) for (const id of saint.celebrationIds) expect(days.has(id), id).toBe(true)
    expect(devotional.length).toBeGreaterThan(80)
  })

  it('São Luís e Santa Zélia Martin são encontrados pelo nome e no dia 12 de julho', () => {
    expect(searchFor('zelia')).toContain('luis-e-zelia-martin')
    expect(searchFor('sao luis')).toContain('luis-e-zelia-martin')
    const day = liturgicalDay(fromIsoKey('2027-07-12'))
    expect(day.devotions.map((c) => saintForCelebration(c.id)?.id)).toContain('luis-e-zelia-martin')
  })

  it('textos sem emoji, com Igreja e Missa em maiúscula, e pinturas que existem', () => {
    for (const saint of SAINTS) {
      const text = [saint.nome, saint.subtitulo, saint.resumo, saint.nota, ...saint.historia, ...saint.milagres.flatMap((m) => [m.titulo, m.texto])].join(' ')
      expect(text, saint.id).not.toMatch(/\p{Extended_Pictographic}/u)
      expect(text, saint.id).not.toMatch(/(^|\s)(igreja|missa)(\s|[.,;:]|$)/)
      const art = IMAGES[saint.celebrationIds[0]]
      if (art) expect(FILES.has(art.arquivo), art.arquivo).toBe(true)
    }
  })
})
