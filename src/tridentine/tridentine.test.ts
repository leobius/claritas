import { describe, expect, it } from 'vitest'
import { TRIDENTINE_GUIDE } from './guia'
import { TRIDENTINE_PARTS } from './missa'

const EMOJI = /\p{Extended_Pictographic}/u

describe('seção tridentina', () => {
  it('as partes da Missa têm ids únicos e textos completos', () => {
    const ids = TRIDENTINE_PARTS.map((part) => part.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const part of TRIDENTINE_PARTS) {
      expect(part.oQueAcontece.length).toBeGreaterThan(60)
    }
  })

  it('segue a ordem do rito: pé do altar, Evangelho, consagração, último Evangelho', () => {
    const index = (id: string) => TRIDENTINE_PARTS.findIndex((part) => part.id === id)
    expect(index('tr-iudica')).toBeLessThan(index('tr-evangelho'))
    expect(index('tr-evangelho')).toBeLessThan(index('tr-consagracao'))
    expect(index('tr-consagracao')).toBeLessThan(index('tr-comunhao'))
    expect(index('tr-comunhao')).toBeLessThan(index('tr-ultimo-evangelho'))
  })

  it('sem emoji, com Igreja e Missa em maiúscula', () => {
    const text = [
      ...TRIDENTINE_PARTS.flatMap((part) => [part.nome, part.oQueAcontece, part.resposta ?? '']),
      ...TRIDENTINE_GUIDE.flatMap((section) => [section.titulo, ...section.paragrafos]),
    ]
      .join(' ')
      .replace(/Ite, missa est/g, '')
    expect(text).not.toMatch(EMOJI)
    expect(text).not.toMatch(/\bigreja\b|\bmissa\b/)
  })
})
