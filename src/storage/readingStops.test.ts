import { describe, expect, it } from 'vitest'
import { keepReading, loadReadingStops, NO_STOPS, persistReadingStops, resumeReading } from './readingStops'
import { STOP_HOURS } from './rosaryStop'
import { memoryStore } from './store'

const NOW = Date.UTC(2026, 11, 24, 10, 0)
const HOUR = 3_600_000

describe('onde a oração guiada e a história do santo pararam', () => {
  it('volta ao mesmo passo, só na mesma oração', () => {
    const stops = keepReading(NO_STOPS, 'guiada', { id: 'manha', passo: 3, total: 7 }, NOW)
    expect(resumeReading(stops, 'guiada', { id: 'manha', total: 7 }, NOW + HOUR)).toBe(3)
    expect(resumeReading(stops, 'guiada', { id: 'noite', total: 7 }, NOW + HOUR)).toBe(0)
    expect(resumeReading(stops, 'encontro', { id: 'manha', total: 7 }, NOW + HOUR)).toBe(0)
  })

  it('no primeiro e no último passo não há o que guardar', () => {
    const stops = keepReading(NO_STOPS, 'encontro', { id: 'santa-monica', passo: 2, total: 6 }, NOW)
    expect(keepReading(stops, 'encontro', { id: 'santa-monica', passo: 5, total: 6 }, NOW).encontro).toBeNull()
    expect(keepReading(stops, 'encontro', { id: 'santa-monica', passo: 0, total: 6 }, NOW).encontro).toBeNull()
  })

  it('depois de algumas horas começa do início', () => {
    const stops = keepReading(NO_STOPS, 'guiada', { id: 'manha', passo: 3, total: 7 }, NOW)
    expect(resumeReading(stops, 'guiada', { id: 'manha', total: 7 }, NOW + STOP_HOURS * HOUR + 1)).toBe(0)
  })

  it('se o texto encurtou numa atualização, começa do início', () => {
    const stops = keepReading(NO_STOPS, 'guiada', { id: 'manha', passo: 5, total: 7 }, NOW)
    expect(resumeReading(stops, 'guiada', { id: 'manha', total: 5 }, NOW)).toBe(0)
  })

  it('a história de um santo não apaga a oração parada', () => {
    const prayer = keepReading(NO_STOPS, 'guiada', { id: 'noite', passo: 2, total: 7 }, NOW)
    const both = keepReading(prayer, 'encontro', { id: 'santa-monica', passo: 1, total: 6 }, NOW)
    expect(both.guiada).toEqual(prayer.guiada)
  })

  it('lê de volta e ignora o que não reconhece', () => {
    const store = memoryStore()
    const stops = keepReading(NO_STOPS, 'guiada', { id: 'manha', passo: 3, total: 7 }, NOW)
    persistReadingStops(stops, store)
    expect(loadReadingStops(store)).toEqual(stops)
    ;['x', { guiada: 3 }, { guiada: { id: 3, passo: 1, em: NOW } }, { guiada: { id: 'manha', passo: 1.5, em: NOW } }, { guiada: { id: 'manha', passo: 1, em: 'ontem' } }].forEach((raw) => {
      store.setItem('missario:leitura-parada', JSON.stringify(raw))
      expect(loadReadingStops(store), JSON.stringify(raw)).toEqual(NO_STOPS)
    })
  })
})
