import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../liturgy/calendar'
import { utc } from '../liturgy/dates'
import { CHANTS, GROUPS } from './catalog'
import { chantOfDay, themesFor } from './chantOfDay'

const files = import.meta.glob('/public/cantos/*.ogg')

describe('cantos litúrgicos', () => {
  it('cada canto tem arquivo, licença livre e fonte', () => {
    for (const chant of CHANTS) {
      expect(files[`/public${chant.arquivo}`], chant.slug).toBeDefined()
      expect(chant.licenca).toMatch(/^(Domínio público|CC BY(-SA)? \d\.\d)$/)
      expect(chant.fonte).toMatch(/^https:\/\/(commons\.wikimedia\.org|freemusicarchive\.org|archive\.org)\//)
    }
    expect(new Set(CHANTS.map((c) => c.slug)).size).toBe(CHANTS.length)
  })

  it('o canto do dia acompanha o tempo e as festas', () => {
    const pick = (y: number, m: number, d: number) => chantOfDay(liturgicalDay(utc(y, m, d)), CHANTS)!
    expect(pick(2026, 12, 14).temas).toContain('advento')
    expect(pick(2026, 12, 25).temas.some((t) => t === 'natal' || t === 'festa')).toBe(true)
    expect(pick(2027, 3, 10).temas).toContain('quaresma')
    expect(pick(2027, 4, 6).temas).toContain('pascoa')
    expect(pick(2027, 5, 27).temas).toContain('eucaristia')
    expect(themesFor(liturgicalDay(utc(2027, 5, 16)))[0]).toBe('espirito-santo')
    expect(pick(2027, 5, 16).temas, 'sem canto do Espírito Santo por coro, Pentecostes fica com os da Páscoa').toContain('pascoa')
    expect(pick(2026, 11, 2).temas).toContain('defuntos')
    expect(themesFor(liturgicalDay(utc(2027, 12, 8)))[0]).toBe('maria')
  })

  it('todo canto está num grupo da lista, e nenhum grupo fica vazio', () => {
    expect(new Set(CHANTS.map(({ grupo }) => grupo))).toEqual(new Set(GROUPS.map(({ id }) => id)))
  })

  it('todo dia do ano tem um canto', () => {
    for (let d = 0; d < 366; d++) expect(chantOfDay(liturgicalDay(new Date(Date.UTC(2027, 0, 1 + d))), CHANTS)).toBeDefined()
  })
})
