import { describe, expect, it } from 'vitest'
import { prayerById } from '.'
import { GUIDED_PRAYERS, guidedPrayerForNow } from './data/guiadas'

const EMOJI = /\p{Extended_Pictographic}/u

describe('orações guiadas', () => {
  it('manhã e noite, cada passo com instrução e algo para rezar ou fazer', () => {
    expect(GUIDED_PRAYERS.map((g) => g.id)).toEqual(['manha', 'noite'])
    for (const guided of GUIDED_PRAYERS) {
      expect(guided.passos.length).toBeGreaterThanOrEqual(5)
      for (const step of guided.passos) {
        expect(step.instrucao.length).toBeGreaterThan(40)
        if (step.prayerId) expect(prayerById(step.prayerId), step.prayerId).toBeDefined()
        const text = [step.titulo, step.instrucao, step.oracao ?? ''].join(' ')
        expect(text).not.toMatch(EMOJI)
        expect(text).not.toMatch(/\bigreja\b|\bmissa\b/)
      }
    }
  })

  it('as duas ensinam a agradecer', () => {
    for (const guided of GUIDED_PRAYERS) {
      expect(guided.passos.some((s) => /agradec|graças/i.test(s.titulo + s.instrucao))).toBe(true)
    }
  })

  it('a noite segue o exame de Santo Inácio: graças, luz, exame, perdão, propósito', () => {
    const titles = GUIDED_PRAYERS[1].passos.map((s) => s.titulo)
    const order = ['Dar graças', 'Pedir luz', 'Examinar o dia', 'Pedir perdão', 'Propósito para amanhã'].map((t) => titles.indexOf(t))
    expect(order.every((i) => i >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  it('sugere a oração da manhã antes das 15h e a da noite depois', () => {
    expect(guidedPrayerForNow(new Date(2026, 11, 13, 7))).toBe('manha')
    expect(guidedPrayerForNow(new Date(2026, 11, 13, 21))).toBe('noite')
  })
})
