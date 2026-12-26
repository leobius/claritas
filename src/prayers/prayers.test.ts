import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { ABOUT_ROSARY, PRAYERS, PRAYER_GUIDE, ROSARY_MYSTERIES, ROSARY_SOURCES, ROSARY_STEPS, mysteriesForWeekday, prayerById } from './index'

describe('orações', () => {
  it('tem ids únicos', () => {
    const ids = PRAYERS.map((prayer) => prayer.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('preenche quando, porque, como rezar, texto e fonte em toda oração', () => {
    for (const prayer of PRAYERS) {
      expect(prayer.titulo.trim(), prayer.id).not.toBe('')
      expect(prayer.resumo.trim(), prayer.id).not.toBe('')
      expect(prayer.quando.trim(), prayer.id).not.toBe('')
      expect(prayer.porque.trim(), prayer.id).not.toBe('')
      expect(prayer.fonte.trim(), prayer.id).not.toBe('')
      expect(prayer.comoRezar.length, prayer.id).toBeGreaterThan(0)
      expect(prayer.texto.length, prayer.id).toBeGreaterThan(0)
      expect(prayer.comoRezar.every((step) => step.trim() !== ''), prayer.id).toBe(true)
      expect(prayer.texto.every((line) => line.trim() !== ''), prayer.id).toBe(true)
    }
  })

  it('traz salmos e novenas', () => {
    expect(PRAYERS.filter((prayer) => prayer.categoria === 'salmos').length).toBeGreaterThanOrEqual(8)
    expect(PRAYERS.filter((prayer) => prayer.categoria === 'novenas').length).toBeGreaterThanOrEqual(2)
  })

  it('dá a numeração da Vulgata e a hebraica e cita a fonte em cada salmo', () => {
    for (const prayer of PRAYERS.filter((item) => item.categoria === 'salmos')) {
      expect(prayer.titulo, prayer.id).toMatch(/^Salmo \d+ \(\d+\)/)
      expect(prayer.fonte, prayer.id).toContain('Figueiredo')
      expect(prayer.fonte, prayer.id).toContain('archive.org')
    }
  })

  it('mantém o latim com o mesmo número de linhas do salmo em português', () => {
    for (const prayer of PRAYERS.filter((item) => item.categoria === 'salmos')) {
      expect(prayer.latim?.length, prayer.id).toBe(prayer.texto.length)
    }
  })

  it('acha uma oração pelo id', () => {
    expect(prayerById('pai-nosso')?.titulo).toBe('Pai-Nosso')
    expect(prayerById('inexistente')).toBeUndefined()
  })
})

describe('guia de oração', () => {
  it('tem as seções principais, cada uma com texto', () => {
    const ids = PRAYER_GUIDE.map((section) => section.id)
    expect(ids).toEqual(expect.arrayContaining(['por-que-rezar', 'como-rezar', 'quando-rezar', 'por-onde-comecar']))
    for (const section of PRAYER_GUIDE) {
      expect(section.paragrafos.length, section.id).toBeGreaterThan(0)
    }
  })
})

describe('terço', () => {
  it('explica o terço e o Rosário no mesmo lugar, com a fonte', () => {
    expect(ABOUT_ROSARY.join(' ')).toMatch(/terça parte.*mistérios luminosos.*Rosário inteiro/)
    expect(ABOUT_ROSARY.flatMap((text) => copyProblems(text, { max: 600 }))).toEqual([])
    expect(ROSARY_SOURCES[0]).toContain('vatican.va')
    expect(PRAYER_GUIDE.map(({ id }) => id)).not.toContain('terco-e-rosario')
  })

  it('tem os passos', () => {
    expect(ROSARY_STEPS.length).toBeGreaterThan(5)
  })

  it('tem quatro grupos de cinco mistérios, com meditação e referência', () => {
    expect(ROSARY_MYSTERIES).toHaveLength(4)
    for (const set of ROSARY_MYSTERIES) {
      expect(set.misterios, set.id).toHaveLength(5)
      for (const mystery of set.misterios) {
        expect(mystery.meditacao.trim()).not.toBe('')
        expect(mystery.referencia.trim()).not.toBe('')
      }
    }
  })

  it('cobre os sete dias da semana, cada dia com um só grupo', () => {
    for (let weekday = 0; weekday <= 6; weekday += 1) {
      expect(mysteriesForWeekday(weekday), String(weekday)).toBeDefined()
      expect(ROSARY_MYSTERIES.filter((set) => set.dias.includes(weekday)), String(weekday)).toHaveLength(1)
    }
  })

  it('segue a distribuição de São João Paulo II', () => {
    expect(mysteriesForWeekday(0)?.id).toBe('gloriosos')
    expect(mysteriesForWeekday(1)?.id).toBe('gozosos')
    expect(mysteriesForWeekday(2)?.id).toBe('dolorosos')
    expect(mysteriesForWeekday(3)?.id).toBe('gloriosos')
    expect(mysteriesForWeekday(4)?.id).toBe('luminosos')
    expect(mysteriesForWeekday(5)?.id).toBe('dolorosos')
    expect(mysteriesForWeekday(6)?.id).toBe('gozosos')
  })
})
