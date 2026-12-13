import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { addDays, fromIsoKey } from '../../liturgy/dates'
import { prayerById } from '../../prayers'
import { dayCard } from '../dayCard'
import { ADVENT_FINAL_DAYS, ADVENT_SUNDAYS, ADVENT_WEEKDAYS } from './advento'
import { AFTER_EPIPHANY, BEFORE_EPIPHANY, CHRISTMAS_OCTAVE } from './natal'
import { seasonDayContent } from '.'

const cardOf = (key: string) => dayCard(liturgicalDay(fromIsoKey(key)))

const ALL = [
  ...Object.values(ADVENT_SUNDAYS),
  ...Object.values(ADVENT_WEEKDAYS),
  ...Object.values(ADVENT_FINAL_DAYS),
  ...Object.values(CHRISTMAS_OCTAVE),
  ...Object.values(BEFORE_EPIPHANY),
  ...Object.values(AFTER_EPIPHANY),
]

const EMOJI = /\p{Extended_Pictographic}/u

describe('textos do Advento e do Natal', () => {
  it('cada texto tem título, texto e sugestão, sem emoji, com Igreja e Missa em maiúscula', () => {
    for (const content of ALL) {
      expect(content.titulo).toBeTruthy()
      expect(content.texto.length).toBeGreaterThan(80)
      expect(content.paraViverHoje).toBeTruthy()
      const all = [content.titulo, content.texto, content.paraViverHoje, content.oracao].join(' ')
      expect(all).not.toMatch(EMOJI)
      expect(all).not.toMatch(/\bigreja\b|\bmissa\b/)
    }
  })

  it('as orações sugeridas existem', () => {
    for (const suggestion of ALL.flatMap((content) => content.oracoes ?? [])) {
      expect(prayerById(suggestion.prayerId), suggestion.prayerId).toBeDefined()
    }
  })

  it('cobre todos os dias do Advento e do Natal sem festa própria, em dois anos seguidos', () => {
    for (const [start, length] of [['2026-11-29', 43], ['2027-11-28', 43]] as const) {
      for (let i = 0; i < length; i++) {
        const day = liturgicalDay(addDays(fromIsoKey(start), i))
        if (day.celebration || day.commemorations.length > 0) continue
        expect(seasonDayContent(day), day.key).toBeDefined()
      }
    }
  })
})

describe('cartão do dia no Advento e no Natal', () => {
  it('mostra o domingo Gaudete', () => {
    expect(cardOf('2026-12-13').titulo).toBe('Gaudete')
  })

  it('mostra o texto do dia de semana do Advento', () => {
    expect(cardOf('2026-12-15').titulo).toBe('Os dois filhos')
  })

  it('a antífona do Ó vem antes da memória facultativa, que fica citada no texto', () => {
    const card = cardOf('2026-12-21')
    expect(card.titulo).toBe('Ó Oriente')
    expect(card.texto).toContain('São Pedro Canísio')
  })

  it('a memória facultativa fora dos dias privilegiados continua em destaque', () => {
    expect(cardOf('2026-12-09').titulo).toContain('Juan Diego')
  })

  it('na Oitava do Natal o dia vem antes de São Silvestre', () => {
    const card = cardOf('2026-12-31')
    expect(card.titulo).toBe('O Verbo se fez carne')
    expect(card.texto).toContain('São Silvestre')
  })

  it('depois da Epifania segue o dia da semana', () => {
    expect(cardOf('2027-01-05').titulo).toBe('Dai-lhes vós mesmos de comer')
  })

  it('as festas do Natal continuam com o próprio texto', () => {
    expect(cardOf('2026-12-25').titulo).toBe('Natal do Senhor')
  })
})
