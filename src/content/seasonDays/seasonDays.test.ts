import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { addDays, fromIsoKey } from '../../liturgy/dates'
import { prayerById } from '../../prayers'
import { dayCard } from '../dayCard'
import { ADVENT_FINAL_DAYS, ADVENT_SUNDAYS, ADVENT_WEEKDAYS } from './advento'
import { AFTER_EPIPHANY, BEFORE_EPIPHANY, CHRISTMAS_OCTAVE } from './natal'
import { ORDINARY_WEEKDAYS_01_09 } from './comum-01-09'
import { ORDINARY_WEEKDAYS_10_17 } from './comum-10-17'
import { ORDINARY_WEEKDAYS_18_25 } from './comum-18-25'
import { ORDINARY_WEEKDAYS_26_34 } from './comum-26-34'
import { ORDINARY_SUNDAYS_A } from './domingos-a'
import { ORDINARY_SUNDAYS_B } from './domingos-b'
import { ORDINARY_SUNDAYS_C } from './domingos-c'
import { EASTER_OCTAVE, EASTER_SUNDAYS, EASTER_WEEKDAYS } from './pascoa'
import { HOLY_WEEK, LENT_AFTER_ASHES, LENT_SUNDAYS, LENT_WEEKDAYS } from './quaresma'
import { seasonDayContent } from '.'

const cardOf = (key: string) => dayCard(liturgicalDay(fromIsoKey(key)))

const ALL = [
  ...[ORDINARY_WEEKDAYS_01_09, ORDINARY_WEEKDAYS_10_17, ORDINARY_WEEKDAYS_18_25, ORDINARY_WEEKDAYS_26_34].flatMap((weeks) => Object.values(weeks)),
  ...[ORDINARY_SUNDAYS_A, ORDINARY_SUNDAYS_B, ORDINARY_SUNDAYS_C, EASTER_OCTAVE, EASTER_SUNDAYS, HOLY_WEEK, LENT_AFTER_ASHES, LENT_SUNDAYS].flatMap((days) => Object.values(days)),
  ...Object.values(EASTER_WEEKDAYS),
  ...Object.values(LENT_WEEKDAYS),
  ...Object.values(ADVENT_SUNDAYS),
  ...Object.values(ADVENT_WEEKDAYS),
  ...Object.values(ADVENT_FINAL_DAYS),
  ...Object.values(CHRISTMAS_OCTAVE),
  ...Object.values(BEFORE_EPIPHANY),
  ...Object.values(AFTER_EPIPHANY),
]

const EMOJI = /\p{Extended_Pictographic}/u

describe('textos do ano litúrgico', () => {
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

describe('o ano inteiro', () => {
  const FIRST = fromIsoKey('2026-11-29')
  const THREE_CYCLES = 1097

  it('todo dia sem festa própria tem texto escrito para ele, nos três ciclos', () => {
    const missing = Array.from({ length: THREE_CYCLES }, (_, i) => liturgicalDay(addDays(FIRST, i)))
      .filter((day) => !day.celebration && day.commemorations.length === 0 && !seasonDayContent(day))
      .map((day) => `${day.key} ${day.season} ${day.week}`)
    expect(missing).toEqual([])
  })

  it('na Quaresma e na Oitava da Páscoa o dia vem antes da memória do santo', () => {
    expect(cardOf('2027-02-22').texto).toBeTruthy()
    expect(cardOf('2027-03-30').destaque).toBeUndefined()
    expect(cardOf('2027-03-22').destaque).toBeUndefined()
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
