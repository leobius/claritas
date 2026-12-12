import { describe, expect, it } from 'vitest'
import { FIXED_CELEBRATIONS } from '../../liturgy/fixed'
import { movableCelebrations } from '../../liturgy/movable'
import { AGOSTO } from './agosto'
import type { MonthTraditions } from './fontes'
import { NOVEMBRO } from './novembro'
import { OUTUBRO } from './outubro'
import { SETEMBRO } from './setembro'

const MONTHS: ReadonlyArray<readonly [number, MonthTraditions]> = [
  [8, AGOSTO],
  [9, SETEMBRO],
  [10, OUTUBRO],
  [11, NOVEMBRO],
]

const CALENDAR_IDS = new Set([
  ...FIXED_CELEBRATIONS.map((celebration) => celebration.id),
  ...movableCelebrations(2027).map((dated) => dated.celebration.id),
])

const allCostumes = MONTHS.flatMap(([, month]) => [
  ...Object.values(month.celebracoes).flat(),
  ...Object.values(month.dias).flat(),
])

describe('costumes de agosto a novembro', () => {
  it('tem texto e fonte em todo costume', () => {
    expect(allCostumes.length).toBeGreaterThan(20)
    for (const costume of allCostumes) {
      expect(costume.texto.trim().length, costume.texto).toBeGreaterThan(20)
      expect(costume.fonte.trim().length, costume.texto).toBeGreaterThan(20)
    }
  })

  it('usa apenas celebrações que existem no calendário', () => {
    for (const [, month] of MONTHS) {
      for (const id of Object.keys(month.celebracoes)) {
        expect(CALENDAR_IDS.has(id), id).toBe(true)
        expect(month.celebracoes[id]?.length, id).toBeGreaterThan(0)
      }
    }
  })

  it('usa chaves de dia válidas dentro do próprio mês', () => {
    for (const [monthNumber, month] of MONTHS) {
      for (const key of Object.keys(month.dias)) {
        const match = /^(\d{2})-(\d{2})$/.exec(key)
        expect(match, key).not.toBeNull()
        const day = Number(match![2])
        const lastDay = new Date(Date.UTC(2027, monthNumber, 0)).getUTCDate()
        expect(Number(match![1]), key).toBe(monthNumber)
        expect(day >= 1 && day <= lastDay, key).toBe(true)
      }
    }
  })

  it('não usa emojis', () => {
    for (const costume of allCostumes) {
      expect(/\p{Extended_Pictographic}/u.test(costume.texto), costume.texto).toBe(false)
    }
  })

  it('marca as lendas', () => {
    expect(allCostumes.some((costume) => costume.lenda === true)).toBe(true)
  })
})
