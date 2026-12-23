import { describe, expect, it } from 'vitest'
import { prayerFor, remembersToday } from './prayerFor'

describe('a oração com o nome da pessoa', () => {
  it('põe o nome em todos os lugares, mesmo com sinais especiais', () => {
    const text = prayerFor({ nome: 'Zé $& Ana', tipo: 'querida' }).oracao
    expect(text).toContain('Zé $& Ana')
    expect(text).not.toContain('{nome}')
  })

  it('lembra o dia de quem partiu, só para quem partiu', () => {
    expect(remembersToday({ tipo: 'partiu', dia: '12-23' }, '2026-12-23')).toBe(true)
    expect(remembersToday({ tipo: 'partiu', dia: '12-24' }, '2026-12-23')).toBe(false)
    expect(remembersToday({ tipo: 'partiu' }, '2026-12-23')).toBe(false)
    expect(remembersToday({ tipo: 'doente', dia: '12-23' }, '2026-12-23')).toBe(false)
  })
})
