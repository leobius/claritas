import { describe, expect, it } from 'vitest'
import { guidedPrayerById } from './data/guiadas'
import { prayerById } from './index'
import { prayerMoment, skyAt } from './moment'

const ORDINARY_DAY = '2026-08-10'
const at = (hour: number, minute = 0) => hour * 60 + minute

describe('oração para agora', () => {
  it('muda o céu com a hora', () => {
    expect([6, 11, 17, 22, 2].map(skyAt)).toEqual(['aurora', 'dia', 'ocaso', 'noite', 'noite'])
  })

  it('chama para o Angelus perto do meio-dia e das seis da tarde', () => {
    expect(prayerMoment(at(11, 45), 'comum', ORDINARY_DAY).title).toContain('Angelus')
    expect(prayerMoment(at(18, 20), 'comum', ORDINARY_DAY).title).toContain('Angelus')
    expect(prayerMoment(at(13), 'comum', ORDINARY_DAY).title).not.toContain('Angelus')
  })

  it('troca o Angelus pelo Regina Caeli no Tempo Pascal', () => {
    expect(prayerMoment(at(12), 'pascoa', ORDINARY_DAY).target.id).toBe('regina-caeli')
  })

  it('sempre leva a uma oração que existe', () => {
    for (let minutes = 0; minutes < at(24); minutes += 15) {
      const { target } = prayerMoment(minutes, 'comum', ORDINARY_DAY)
      expect(target.kind === 'guiada' ? guidedPrayerById(target.id) : prayerById(target.id)).toBeDefined()
    }
  })

  it('na noite de Natal abre a ceia, e na última noite do ano, a virada', () => {
    const idAt = (day: string, hour: number) => prayerMoment(at(hour), 'natal', day).target.id
    expect(idAt('2026-12-24', 13)).toBe('vinde-espirito-santo')
    expect(['2026-12-24', '2026-12-25'].map((day, night) => idAt(day, night ? 0 : 21))).toEqual(['ceia-de-natal', 'ceia-de-natal'])
    expect(idAt('2026-12-25', 21)).toBe('noite')
    expect(idAt('2026-12-31', 22)).toBe('virada-do-ano')
    expect(idAt('2027-01-01', 1)).toBe('virada-do-ano')
    expect(idAt('2027-01-01', 22)).toBe('noite')
  })
})
