import { describe, expect, it } from 'vitest'
import { liturgicalDay, monthDays } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import { prayerById } from '../prayers'
import { dayCard } from './dayCard'
import { SEASON_TEXTS, seasonCard } from './fallback'
import { suggestPrayers } from './prayerSuggestions'
import { ALL_COSTUMES } from './traditions'

const cardOf = (key: string) => dayCard(liturgicalDay(fromIsoKey(key)))

const daysOf = (year: number) => Array.from({ length: 12 }, (_, i) => monthDays(year, i + 1)).flat()

describe('costumes de dezembro e janeiro', () => {
  it('tem texto e fonte em todo costume', () => {
    expect(ALL_COSTUMES.length).toBeGreaterThan(30)
    for (const costume of ALL_COSTUMES) {
      expect(costume.texto.trim().length, costume.texto).toBeGreaterThan(20)
      expect(costume.fonte.trim().length, costume.texto).toBeGreaterThan(20)
    }
  })

  it('não repete costume nos textos de reserva do tempo litúrgico', () => {
    const fallbackTexts = Object.values(SEASON_TEXTS).flatMap((season) => [season.texto, ...season.sugestoes])
    for (const costume of ALL_COSTUMES) {
      expect(fallbackTexts.some((text) => text.includes(costume.texto) || costume.texto.includes(text))).toBe(false)
    }
    expect(seasonCard('comum', 13).costumes).toBeUndefined()
  })

  it('usa o costume da celebração', () => {
    const card = cardOf('2027-12-27')
    expect(card.costumes[0]?.fonte).toContain('Rituale Romanum')
    expect(card.tradicao).toBe(card.costumes[0]?.texto)
  })

  it('usa o costume do dia do tempo litúrgico quando não há celebração', () => {
    expect(cardOf('2027-12-18').costumes.map((c) => c.texto).join(' ')).toContain('Expectação')
    expect(cardOf('2027-01-05').costumes[0]?.fonte).toContain('Cascudo')
  })

  it('não inventa costume fora do Advento e do Natal sem celebração própria', () => {
    const free = daysOf(2027).find((day) => day.season === 'comum' && !day.celebration && day.commemorations.length === 0)
    expect(free).toBeDefined()
    const card = dayCard(free!)
    expect(card.costumes).toHaveLength(0)
    expect(card.paraViverHoje).toBeTruthy()
    expect(card.tradicao).toBe(card.paraViverHoje)
  })

  it('marca as lendas', () => {
    const nicolau = cardOf('2027-12-06').costumes
    expect(nicolau.some((c) => c.lenda === true)).toBe(true)
  })
})

describe('orações sugeridas', () => {
  it('sugere de uma a três orações existentes para todo dia de 2027', () => {
    for (const day of daysOf(2027)) {
      const suggestions = suggestPrayers(day)
      expect(suggestions.length, day.key).toBeGreaterThanOrEqual(1)
      expect(suggestions.length, day.key).toBeLessThanOrEqual(3)
      for (const suggestion of suggestions) {
        expect(prayerById(suggestion.prayerId), `${day.key} ${suggestion.prayerId}`).toBeDefined()
        expect(suggestion.motivo.trim(), day.key).not.toBe('')
      }
    }
  })

  it('só usa orações existentes em dezembro de 2026 e janeiro de 2028', () => {
    for (const day of [...monthDays(2026, 12), ...monthDays(2028, 1)]) {
      for (const suggestion of suggestPrayers(day)) {
        expect(prayerById(suggestion.prayerId), `${day.key} ${suggestion.prayerId}`).toBeDefined()
      }
    }
  })

  it('segue os costumes do fim e do começo do ano', () => {
    expect(suggestPrayers(liturgicalDay(fromIsoKey('2027-12-31')))[0]?.prayerId).toBe('te-deum')
    expect(suggestPrayers(liturgicalDay(fromIsoKey('2027-01-01')))[0]?.prayerId).toBe('veni-creator')
    expect(suggestPrayers(liturgicalDay(fromIsoKey('2027-12-20'))).map((s) => s.prayerId)).toContain('novena-de-natal')
  })

  it('sugere as antífonas próprias na Imaculada', () => {
    const ids = suggestPrayers(liturgicalDay(fromIsoKey('2027-12-08'))).map((s) => s.prayerId)
    expect(ids[0]).toBe('tota-pulchra')
  })

  it('troca o Angelus pelo Regina Caeli no Tempo Pascal', () => {
    const ids = suggestPrayers(liturgicalDay(fromIsoKey('2027-04-06'))).map((s) => s.prayerId)
    expect(ids).toContain('regina-caeli')
    expect(ids).not.toContain('angelus')
  })

  it('chega à mensagem do dia', () => {
    expect(cardOf('2027-12-31').oracoes[0]?.prayerId).toBe('te-deum')
  })
})
