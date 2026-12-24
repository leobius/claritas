import { describe, expect, it } from 'vitest'
import { loadRosaryStop, loadWayStop, persistRosaryStop, persistWayStop, recentStop, reachPrayer, STOP_HOURS } from './rosaryStop'
import { memoryStore } from './store'

const NOW = Date.UTC(2026, 11, 23, 21, 0)
const HOUR = 3_600_000

describe('onde o terço parou', () => {
  it('guarda o ponto e esquece no começo e no fim', () => {
    expect(reachPrayer('dolorosos', 34, 79, NOW)).toEqual({ conjunto: 'dolorosos', passo: 34, em: NOW })
    expect(reachPrayer('dolorosos', 0, 79, NOW)).toBeNull()
    expect(reachPrayer('dolorosos', 78, 79, NOW)).toBeNull()
  })

  it('vale por algumas horas, mesmo depois da meia-noite', () => {
    const stop = reachPrayer('dolorosos', 34, 79, NOW)
    expect(recentStop(stop, NOW + 4 * HOUR)).toBe(stop)
    expect(recentStop(stop, NOW + STOP_HOURS * HOUR + 1)).toBeNull()
    expect(recentStop(stop, NOW - HOUR)).toBeNull()
    expect(recentStop(null, NOW)).toBeNull()
  })

  it('lê de volta e ignora o que não reconhece', () => {
    const store = memoryStore()
    const stop = reachPrayer('gozosos', 12, 79, NOW)
    persistRosaryStop(stop, store)
    expect(loadRosaryStop(store)).toEqual(stop)
    persistRosaryStop(null, store)
    expect(loadRosaryStop(store)).toBeNull()
    ;[{ conjunto: 'outros', passo: 3, em: NOW }, { conjunto: 'via-sacra', passo: 3, em: NOW }, { conjunto: 'gozosos', passo: 3.5, em: NOW }, { conjunto: 'gozosos', passo: 3, em: 'ontem' }].forEach((raw) => {
      store.setItem('missario:terco-parado', JSON.stringify(raw))
      expect(loadRosaryStop(store), JSON.stringify(raw)).toBeNull()
    })
  })

  it('o terço e a Via-Sacra guardam cada um o seu lugar', () => {
    const store = memoryStore()
    const rosary = reachPrayer('gozosos', 12, 79, NOW)
    const way = reachPrayer('via-sacra', 30, 115, NOW)
    persistRosaryStop(rosary, store)
    persistWayStop(way, store)
    expect(loadRosaryStop(store)).toEqual(rosary)
    expect(loadWayStop(store)).toEqual(way)
    persistWayStop(null, store)
    expect(loadRosaryStop(store)).toEqual(rosary)
    expect(loadWayStop(store)).toBeNull()
  })
})
