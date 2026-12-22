import { describe, expect, it } from 'vitest'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { readingsFor } from './index'

const BOOK = '(?:Mt|Mc|Lc|Jo|At|Rm|1Cor|2Cor|Gl|Ef|Fl|Cl|1Ts|2Ts|1Tm|2Tm|Tt|Fm|Hb|Tg|1Pd|2Pd|1Jo|2Jo|3Jo|Jd|Ap|Gn|Ex|Lv|Nm|Dt|Js|Jz|Rt|1Sm|2Sm|1Rs|2Rs|1Cr|2Cr|Esd|Ne|Tb|Jt|Est|1Mc|2Mc|Jó|Pr|Ecl|Ct|Sb|Eclo|Is|Jr|Lm|Br|Ez|Dn|Os|Jl|Am|Ab|Jn|Mq|Na|Hab|Sf|Ag|Zc|Ml)'
const PSALM = 'Sl \\d+[AB]?\\(\\d+[AB]?\\)(?:,[\\d.\\-abcdef]+)?(?:; \\d+\\(\\d+\\),[\\d.\\-abcdef]+)?|Sl \\d+(?:,[\\d.\\-abcdef]+)?'
const VERSES = '[\\d.,\\-–abcdefgh; ]+'
const CITATION = new RegExp(`^(?:${BOOK} ${VERSES}|${PSALM})$`)

const parts = (value: string) => value.split(/ ou | \+ /)

function dayOf(key: string) {
  return liturgicalDay(fromIsoKey(key))
}

function everyDay(from: string, to: string) {
  const days: string[] = []
  const cursor = new Date(`${from}T12:00:00Z`)
  const end = new Date(`${to}T12:00:00Z`)
  while (cursor <= end) {
    days.push(cursor.toISOString().slice(0, 10))
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }
  return days
}

describe('leituras da Missa', () => {
  it('tem Evangelho em todos os dias de 2026-11-29 a 2030-12-31', () => {
    const missing = everyDay('2026-11-29', '2030-12-31').filter((key) => !readingsFor(dayOf(key))?.evangelho)
    expect(missing).toEqual([])
  })

  it('usa só citações no formato do Brasil', () => {
    const bad: string[] = []
    for (const key of everyDay('2026-11-29', '2030-12-31')) {
      const readings = readingsFor(dayOf(key))
      if (!readings) continue
      const cells = [readings.primeira, readings.salmo, readings.segunda, readings.evangelho]
      for (const cell of cells) {
        if (!cell) continue
        for (const part of parts(cell)) {
          const text = /^[\d,.\-–abcdef; ]+$/.test(part.trim()) ? 'Mt ' + part.trim() : part.trim()
          if (!CITATION.test(text)) bad.push(`${key}: ${part}`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('usa a numeração grega dos salmos com a hebraica entre parênteses', () => {
    const pairs: Array<[number, number]> = []
    for (const key of everyDay('2026-11-29', '2030-12-31')) {
      const salmo = readingsFor(dayOf(key))?.salmo
      if (!salmo) continue
      for (const part of parts(salmo)) {
        const match = /^Sl (\d+)[AB]?\((\d+)[AB]?\)/.exec(part)
        if (match) pairs.push([Number(match[1]), Number(match[2])])
      }
    }
    const invalid = pairs.filter(([greek, hebrew]) => {
      if (hebrew <= 8 || hebrew >= 148) return true
      if (hebrew === 9) return greek !== 9
      if (hebrew === 10) return greek !== 9
      if (hebrew === 114 || hebrew === 115) return greek !== 113
      if (hebrew === 116) return greek !== 114 && greek !== 115
      if (hebrew === 147) return greek !== 146 && greek !== 147
      return greek !== hebrew - 1
    })
    expect(invalid).toEqual([])
  })

  it('confere o 1º Domingo do Advento nos três ciclos', () => {
    expect(readingsFor(dayOf('2026-11-29'))).toMatchObject({ primeira: 'Is 63,16b-17.19b; 64,2-7', segunda: '1Cor 1,3-9', evangelho: 'Mc 13,33-37' })
    expect(readingsFor(dayOf('2027-11-28'))).toMatchObject({ primeira: 'Jr 33,14-16', evangelho: 'Lc 21,25-28.34-36' })
    expect(readingsFor(dayOf('2028-12-03'))).toMatchObject({ primeira: 'Is 2,1-5', evangelho: 'Mt 24,37-44' })
  })

  it('confere Páscoa e Natal', () => {
    expect(readingsFor(dayOf('2027-03-28'))).toMatchObject({ primeira: 'At 10,34a.37-43', evangelho: 'Jo 20,1-9 ou Lc 24,13-35' })
    expect(readingsFor(dayOf('2026-12-25'))).toMatchObject({ primeira: 'Is 52,7-10', segunda: 'Hb 1,1-6' })
  })

  it('usa a semana 1 do Tempo Comum nos anos I e II', () => {
    expect(readingsFor(dayOf('2027-01-11'))).toMatchObject({ primeira: expect.stringMatching(/^Hb 1,1-6/), evangelho: 'Mc 1,14-20' })
    expect(readingsFor(dayOf('2028-01-10'))?.primeira).toMatch(/^1Sm 1,1-8/)
    expect(readingsFor(dayOf('2027-01-11'))?.primeira).not.toBe(readingsFor(dayOf('2028-01-10'))?.primeira)
  })

  it('usa as leituras próprias de Aparecida, Guadalupe e Marta', () => {
    expect(readingsFor(dayOf('2026-10-12'))).toMatchObject({ evangelho: 'Jo 2,1-11', segunda: 'Ap 12,1.5.13a.15-16a' })
    expect(readingsFor(dayOf('2026-12-12'))).toMatchObject({ primeira: 'Gl 4,4-7', evangelho: 'Lc 1,39-47' })
    expect(readingsFor(dayOf('2027-07-29'))?.evangelho).toMatch(/^Jo 11/)
  })

  it('usa as leituras próprias da festa de Nossa Senhora do Carmo', () => {
    expect(readingsFor(dayOf('2027-07-16'))).toMatchObject({ primeira: 'Zc 2,14-17', evangelho: 'Mt 12,46-50' })
    expect(dayOf('2028-07-16').celebration?.id).not.toBe('nossa-senhora-do-carmo')
    expect(readingsFor(dayOf('2028-07-16'))?.evangelho).toBe('Lc 10,25-37')
  })

  it('tem leituras próprias na Quarta-feira de Cinzas', () => {
    expect(readingsFor(dayOf('2027-02-10'))).toMatchObject({ primeira: 'Jl 2,12-18', evangelho: 'Mt 6,1-6.16-18' })
  })
})
