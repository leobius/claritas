import { describe, expect, it } from 'vitest'
import { guidedPrayerById } from './data/guiadas'
import { prayerById } from './index'
import { prayerMoment, skyAt } from './moment'

const at = (hour: number, minute = 0) => hour * 60 + minute

describe('oração para agora', () => {
  it('muda o céu com a hora', () => {
    expect([6, 11, 17, 22, 2].map(skyAt)).toEqual(['aurora', 'dia', 'ocaso', 'noite', 'noite'])
  })

  it('chama para o Angelus perto do meio-dia e das seis da tarde', () => {
    expect(prayerMoment(at(11, 45), 'comum').title).toContain('Angelus')
    expect(prayerMoment(at(18, 20), 'comum').title).toContain('Angelus')
    expect(prayerMoment(at(13), 'comum').title).not.toContain('Angelus')
  })

  it('troca o Angelus pelo Regina Caeli no Tempo Pascal', () => {
    expect(prayerMoment(at(12), 'pascoa').target.id).toBe('regina-caeli')
  })

  it('sempre leva a uma oração que existe', () => {
    for (let minutes = 0; minutes < at(24); minutes += 15) {
      const { target } = prayerMoment(minutes, 'comum')
      expect(target.kind === 'guiada' ? guidedPrayerById(target.id) : prayerById(target.id)).toBeDefined()
    }
  })
})
