import { describe, expect, it } from 'vitest'
import { loadCatechismStop, persistCatechismStop } from './catechismStop'
import { memoryStore } from './store'

describe('onde a leitura do Catecismo parou', () => {
  it('guarda o parágrafo e devolve depois', () => {
    const store = memoryStore()
    expect(loadCatechismStop(store)).toBeNull()
    expect(persistCatechismStop(1324, store)).toBe(true)
    expect(loadCatechismStop(store)).toBe(1324)
  })

  it('esquece o que não existe', () => {
    const store = memoryStore()
    for (const wrong of ['0', '2866', '1.5', '"1324"', 'null', '{']) {
      store.setItem('missario:catecismo-parada', wrong)
      expect(loadCatechismStop(store), wrong).toBeNull()
    }
  })
})
