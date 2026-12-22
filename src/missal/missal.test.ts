import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../liturgy/calendar'
import { addDays, fromIsoKey, isoKey } from '../liturgy/dates'
import { MASS_PARTS, sundayCycle, weekContext, weekdayCycle } from './index'

const day = (key: string) => liturgicalDay(fromIsoKey(key))

const everyDay = (from: string, to: string) => {
  const days = []
  for (let d = fromIsoKey(from); isoKey(d) <= to; d = addDays(d, 1)) days.push(liturgicalDay(d))
  return days
}

describe('sundayCycle', () => {
  it('starts Year B on the 1st Sunday of Advent 2026', () => {
    expect(sundayCycle(day('2026-11-29'))).toBe('B')
  })

  it('keeps Year A on the Saturday before Advent', () => {
    expect(sundayCycle(day('2026-11-28'))).toBe('A')
  })

  it('stays in Year B through 2027 until the next Advent', () => {
    expect(sundayCycle(day('2027-01-01'))).toBe('B')
    expect(sundayCycle(day('2027-11-27'))).toBe('B')
    expect(sundayCycle(day('2027-11-28'))).toBe('C')
  })

  it('names the year by its civil end year', () => {
    expect(sundayCycle(day('2025-12-01'))).toBe('A')
    expect(sundayCycle(day('2028-12-03'))).toBe('A')
  })
})

describe('weekdayCycle', () => {
  it('uses year I when the liturgical year ends in an odd year', () => {
    expect(weekdayCycle(day('2026-11-29'))).toBe('I')
    expect(weekdayCycle(day('2027-06-15'))).toBe('I')
  })

  it('uses year II when it ends in an even year', () => {
    expect(weekdayCycle(day('2026-11-28'))).toBe('II')
    expect(weekdayCycle(day('2027-11-28'))).toBe('II')
  })
})

describe('weekContext', () => {
  it('returns non-empty fields for every day from Advent 2026 to the end of 2027', () => {
    const days = everyDay('2026-11-29', '2027-12-31')
    expect(days.length).toBe(398)
    for (const d of days) {
      const ctx = weekContext(d)
      expect(ctx.rotulo, d.key).not.toBe('')
      expect(ctx.titulo, d.key).not.toBe('')
      expect(ctx.comoViver, d.key).not.toBe('')
      expect(ctx.texto.length, d.key).toBeGreaterThanOrEqual(1)
      expect(ctx.texto.length, d.key).toBeLessThanOrEqual(3)
      ctx.texto.forEach((p) => expect(p.trim(), d.key).not.toBe(''))
    }
  })

  it('never shows placeholders or undefined values', () => {
    for (const d of everyDay('2026-11-29', '2027-12-31')) {
      const all = JSON.stringify(weekContext(d))
      expect(all, d.key).not.toMatch(/undefined|NaN|\[object/)
    }
  })

  it('labels the Advent weeks with the Sunday cycle', () => {
    expect(weekContext(day('2026-12-16')).rotulo).toBe('3ª semana do Advento · Ano B')
    expect(weekContext(day('2026-11-29')).rotulo).toBe('1ª semana do Advento · Ano B')
  })

  it('celebrates Gaudete in the third week of Advent', () => {
    const ctx = weekContext(day('2026-12-13'))
    expect(ctx.titulo).toContain('Gaudete')
    expect(ctx.texto.join(' ')).toContain('cor-de-rosa')
    expect(ctx.texto.join(' ')).toContain('Jo 1,6-8')
  })

  it('gives each O antiphon on its day', () => {
    expect(weekContext(day('2026-12-17')).texto.join(' ')).toContain('O Sapientia')
    expect(weekContext(day('2026-12-21')).texto.join(' ')).toContain('O Oriens')
    expect(weekContext(day('2026-12-23')).texto.join(' ')).toContain('O Emmanuel')
  })

  it('treats Christmas Eve and the octave', () => {
    expect(weekContext(day('2026-12-24')).titulo).toContain('Véspera')
    expect(weekContext(day('2026-12-25')).rotulo).toBe('Oitava do Natal · Ano B')
    expect(weekContext(day('2026-12-26')).titulo).toContain('Estêvão')
    expect(weekContext(day('2027-01-01')).titulo).toContain('Mãe de Deus')
  })

  it('recognizes Epiphany and the Baptism of the Lord', () => {
    expect(weekContext(day('2027-01-03')).titulo).toContain('Epifania')
    expect(weekContext(day('2027-01-03')).comoViver).toContain('20+C+M+B+27')
    expect(weekContext(day('2027-01-10')).titulo).toContain('Batismo')
  })

  it('follows Lent from the ashes to Holy Week', () => {
    expect(weekContext(day('2027-02-10')).titulo).toContain('pó')
    expect(weekContext(day('2027-02-10')).rotulo).toBe('Início da Quaresma · Ano B')
    expect(weekContext(day('2027-03-07')).titulo).toContain('Laetare')
    expect(weekContext(day('2027-03-21')).titulo).toContain('Ramos')
    expect(weekContext(day('2027-03-21')).texto.join(' ')).toContain('São Marcos')
    expect(weekContext(day('2027-03-24')).rotulo).toBe('Semana Santa · Ano B')
  })

  it('walks through the Triduum day by day', () => {
    expect(weekContext(day('2027-03-25')).titulo).toContain('Ceia do Senhor')
    expect(weekContext(day('2027-03-26')).titulo).toContain('Paixão')
    expect(weekContext(day('2027-03-27')).titulo).toContain('silêncio')
    expect(weekContext(day('2027-03-27')).rotulo).toBe('Tríduo Pascal · Ano B')
  })

  it('covers Easter, Rogations, Ascension and Pentecost', () => {
    expect(weekContext(day('2027-03-28')).titulo).toContain('ressuscitou')
    expect(weekContext(day('2027-03-30')).rotulo).toBe('Oitava da Páscoa · Ano B')
    expect(weekContext(day('2027-04-04')).titulo).toContain('Misericórdia')
    expect(weekContext(day('2027-05-03')).texto.join(' ')).toContain('Rogações')
    expect(weekContext(day('2027-05-09')).titulo).toContain('céus')
    expect(weekContext(day('2027-05-16')).titulo).toContain('Pentecostes')
  })

  it('reads John 6 in Year B, weeks 17 to 21', () => {
    const d = day('2027-07-28')
    expect(d.season).toBe('comum')
    expect(d.week).toBe(17)
    expect(weekContext(d).texto.join(' ')).toContain('Jo 6,1-15')
    expect(weekContext(d).texto.join(' ')).toContain('Pão da Vida')
  })

  it('varies the Ordinary Time texts from week to week', () => {
    const titles = new Set<string>()
    const themes = new Set<string>()
    for (const d of everyDay('2027-01-11', '2027-11-20').filter((x) => x.season === 'comum' && x.isSunday)) {
      titles.add(weekContext(d).titulo)
      themes.add(weekContext(d).texto[1])
    }
    expect(titles.size).toBeGreaterThan(25)
    expect(themes.size).toBeGreaterThan(10)
  })

  it('marks Septuagesima, Corpus Christi and Christ the King', () => {
    expect(weekContext(day('2027-01-24')).texto.join(' ')).toContain('Septuagésima')
    expect(weekContext(day('2027-05-27')).texto.join(' ')).toContain('Corpus Christi')
    expect(weekContext(day('2027-11-21')).texto.join(' ')).toContain('Quas primas')
  })

  it('gives the weekday lectionary cycle and psalter week in Ordinary Time', () => {
    const text = weekContext(day('2027-06-15')).texto.join(' ')
    expect(text).toContain('ano I')
    expect(text).toContain('saltério')
  })
})

describe('MASS_PARTS', () => {
  it('walks through the five parts of the Mass in order', () => {
    const ritos = [...new Set(MASS_PARTS.map((p) => p.rito))]
    expect(ritos).toEqual([
      'Ritos iniciais',
      'Liturgia da Palavra',
      'Liturgia Eucarística',
      'Rito da Comunhão',
      'Ritos finais',
    ])
  })

  it('has unique ids and complete explanations', () => {
    expect(new Set(MASS_PARTS.map((p) => p.id)).size).toBe(MASS_PARTS.length)
    for (const p of MASS_PARTS) {
      expect(p.nome, p.id).not.toBe('')
      expect(p.oQueAcontece.length, p.id).toBeGreaterThan(80)
    }
  })

  it('includes the essential moments for a beginner', () => {
    const ids = MASS_PARTS.map((p) => p.id)
    for (const id of ['kyrie', 'gloria', 'evangelho', 'credo', 'consagracao', 'pai-nosso', 'comunhao', 'despedida']) {
      expect(ids).toContain(id)
    }
  })

  it('kneels for the consecration and sits for the readings', () => {
    const posture = (id: string) => MASS_PARTS.find((p) => p.id === id)?.postura
    expect(posture('consagracao')).toBe('de joelhos')
    expect(posture('oracao-eucaristica')).toBe('de joelhos')
    expect(posture('primeira-leitura')).toBe('sentado')
    expect(posture('evangelho')).toBe('de pé')
    expect(posture('doxologia')).toBe('de pé')
  })

  it('explains fasting and who may receive communion', () => {
    const comunhao = MASS_PARTS.find((p) => p.id === 'comunhao')
    expect(comunhao?.oQueAcontece).toContain('uma hora')
    expect(comunhao?.oQueAcontece).toContain('estado de graça')
  })

  it('teaches the responses used in Brazil, not the literal Latin', () => {
    const answers = MASS_PARTS.map((p) => p.resposta ?? '').join(' ')
    expect(answers).not.toContain('E com o teu espírito')
    expect(MASS_PARTS.find((p) => p.id === 'paz')?.resposta).toContain('O amor de Cristo nos uniu')
  })

  it('uses short traditional responses', () => {
    const saudacao = MASS_PARTS.find((p) => p.id === 'sinal-da-cruz-e-saudacao')
    expect(saudacao?.resposta).toContain('Ele está no meio de nós')
    expect(MASS_PARTS.find((p) => p.id === 'despedida')?.resposta).toContain('Deo gratias')
  })
})
