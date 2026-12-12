import { describe, expect, it } from 'vitest'
import { FIXED_CELEBRATIONS } from '../../liturgy/fixed'
import { movableCelebrations } from '../../liturgy/movable'
import { ABRIL } from './abril'
import { FEVEREIRO } from './fevereiro'
import { MARCO } from './marco'

const MONTHS = [
  { month: 2, traditions: FEVEREIRO },
  { month: 3, traditions: MARCO },
  { month: 4, traditions: ABRIL },
] as const

const MOVABLE_IDS = new Set(movableCelebrations(2027).map((dated) => dated.celebration.id))
const FIXED_MONTH = new Map(FIXED_CELEBRATIONS.map((celebration) => [celebration.id, celebration.month]))

const allCostumes = MONTHS.flatMap(({ traditions }) => [
  ...Object.values(traditions.celebracoes).flat(),
  ...Object.values(traditions.dias).flat(),
])

describe('costumes de fevereiro a abril', () => {
  it('tem texto e fonte em todo costume', () => {
    expect(allCostumes.length).toBeGreaterThan(30)
    for (const costume of allCostumes) {
      expect(costume.texto.trim().length, costume.texto).toBeGreaterThan(20)
      expect(costume.fonte.trim().length, costume.texto).toBeGreaterThan(20)
    }
  })

  it('usa apenas celebrações do calendário, no mês certo', () => {
    for (const { month, traditions } of MONTHS) {
      for (const id of Object.keys(traditions.celebracoes)) {
        const fixedMonth = FIXED_MONTH.get(id)
        expect(fixedMonth !== undefined || MOVABLE_IDS.has(id), id).toBe(true)
        if (fixedMonth !== undefined) expect(fixedMonth, id).toBe(month)
      }
    }
  })

  it('põe as celebrações móveis da Quaresma e da Páscoa em março', () => {
    const movable = MONTHS.flatMap(({ traditions }) => Object.keys(traditions.celebracoes)).filter((id) =>
      MOVABLE_IDS.has(id),
    )
    expect(movable.length).toBeGreaterThan(0)
    for (const id of movable) expect(Object.keys(MARCO.celebracoes), id).toContain(id)
  })

  it('usa chaves de dia válidas dentro do próprio mês', () => {
    for (const { month, traditions } of MONTHS) {
      for (const key of Object.keys(traditions.dias)) {
        expect(key, key).toMatch(/^\d{2}-\d{2}$/)
        const [mm, dd] = key.split('-').map(Number)
        expect(mm, key).toBe(month)
        expect(new Date(Date.UTC(2028, mm - 1, dd)).getUTCMonth(), key).toBe(month - 1)
      }
    }
  })

  it('marca lendas só como booleano verdadeiro', () => {
    for (const costume of allCostumes) {
      if ('lenda' in costume) expect(costume.lenda, costume.texto).toBe(true)
    }
  })
})
