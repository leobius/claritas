import { describe, expect, it } from 'vitest'
import { FIXED_CELEBRATIONS } from '../../liturgy/fixed'
import { movableCelebrations } from '../../liturgy/movable'
import type { Costume } from '../types'
import type { MonthTraditions } from './fontes'
import { JULHO } from './julho'
import { JUNHO } from './junho'
import { MAIO } from './maio'

const MONTHS: readonly (readonly [string, MonthTraditions])[] = [
  ['05', MAIO],
  ['06', JUNHO],
  ['07', JULHO],
]

const DAYS_IN_MONTH: Readonly<Record<string, number>> = { '05': 31, '06': 30, '07': 31 }

const KNOWN_IDS = new Set([
  ...FIXED_CELEBRATIONS.map((c) => c.id),
  ...movableCelebrations(2027).map((d) => d.celebration.id),
])

const allCostumes = (month: MonthTraditions): readonly Costume[] => [
  ...Object.values(month.celebracoes).flat(),
  ...Object.values(month.dias).flat(),
]

describe('costumes de maio a julho', () => {
  it('tem texto e fonte em todo costume', () => {
    for (const [, month] of MONTHS) {
      for (const costume of allCostumes(month)) {
        expect(costume.texto.trim().length, costume.texto).toBeGreaterThan(20)
        expect(costume.fonte.trim().length, costume.texto).toBeGreaterThan(20)
      }
    }
  })

  it('usa apenas celebrações que existem no calendário', () => {
    for (const [, month] of MONTHS) {
      for (const id of Object.keys(month.celebracoes)) {
        expect(KNOWN_IDS.has(id), id).toBe(true)
      }
    }
  })

  it('usa chaves MM-DD válidas dentro do próprio mês', () => {
    for (const [mm, month] of MONTHS) {
      for (const key of Object.keys(month.dias)) {
        expect(key, key).toMatch(/^\d{2}-\d{2}$/)
        const [m, d] = key.split('-')
        expect(m, key).toBe(mm)
        expect(Number(d), key).toBeGreaterThanOrEqual(1)
        expect(Number(d), key).toBeLessThanOrEqual(DAYS_IN_MONTH[mm])
      }
    }
  })

  it('não tem celebração repetida entre os meses', () => {
    const ids = MONTHS.flatMap(([, month]) => Object.keys(month.celebracoes))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('marca como lenda a das fogueiras de São João', () => {
    const joao = JUNHO.celebracoes['natividade-de-sao-joao-batista'] ?? []
    expect(joao.some((c) => c.lenda === true && c.texto.includes('dorme'))).toBe(true)
  })

  it('cobre as festas principais do período', () => {
    for (const id of ['ascensao', 'pentecostes', 'corpus-christi', 'sagrado-coracao', 'santo-antonio', 'natividade-de-sao-joao-batista', 'pedro-e-paulo', 'nossa-senhora-do-carmo', 'joaquim-e-ana']) {
      const found = MONTHS.some(([, month]) => (month.celebracoes[id]?.length ?? 0) > 0)
      expect(found, id).toBe(true)
    }
  })
})
