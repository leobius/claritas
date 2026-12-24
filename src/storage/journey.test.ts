import { describe, expect, it } from 'vitest'
import { chooseMotive, dismissStep, EMPTY_JOURNEY, loadJourney, persistJourney, reachStep, resumeAt } from './journey'
import { memoryStore, writeJson } from './store'

const TODAY = '2027-01-08'

describe('onde a pessoa parou', () => {
  it('guarda o passo de um caminho pela metade e abre de novo nele', () => {
    const journey = reachStep(EMPTY_JOURNEY, { id: 'voltar', passo: 3, total: 9 }, TODAY)
    expect(journey.parado).toEqual({ id: 'voltar', passo: 3, em: TODAY })
    expect(resumeAt(journey, 'voltar', 9)).toBe(3)
    expect(resumeAt(journey, 'primeira-vez', 9)).toBe(0)
  })

  it('não abre num passo que deixou de existir', () => {
    const journey = reachStep(EMPTY_JOURNEY, { id: 'voltar', passo: 8, total: 12 }, TODAY)
    expect(resumeAt(journey, 'voltar', 5)).toBe(0)
  })

  it('voltar à capa esquece a parada, e chegar ao fim marca o caminho como lido uma vez só', () => {
    const paused = reachStep(EMPTY_JOURNEY, { id: 'voltar', passo: 3, total: 9 }, TODAY)
    expect(reachStep(paused, { id: 'voltar', passo: 0, total: 9 }, TODAY).parado).toBeNull()
    const done = reachStep(paused, { id: 'voltar', passo: 8, total: 9 }, TODAY)
    expect(done).toMatchObject({ parado: null, feitos: ['voltar'], ultimo: TODAY })
    expect(reachStep(done, { id: 'voltar', passo: 8, total: 9 }, '2027-03-01')).toMatchObject({ feitos: ['voltar'], ultimo: TODAY })
  })

  it('só olhar a capa de outro caminho não apaga a parada', () => {
    const paused = reachStep(EMPTY_JOURNEY, { id: 'voltar', passo: 3, total: 9 }, TODAY)
    expect(reachStep(paused, { id: 'primeira-vez', passo: 0, total: 12 }, TODAY)).toBe(paused)
  })

  it('tirar a linha esquece a parada e as sugestões num toque só', () => {
    const paused = reachStep(chooseMotive(EMPTY_JOURNEY, 'voltar'), { id: 'voltar', passo: 3, total: 9 }, TODAY)
    const cleared = dismissStep(paused)
    expect(cleared).toMatchObject({ parado: null, dispensado: true })
    expect(reachStep(cleared, { id: 'voltar', passo: 4, total: 9 }, TODAY).parado).toMatchObject({ id: 'voltar', passo: 4 })
    expect(chooseMotive(dismissStep(cleared), 'rezar')).toMatchObject({ motivo: 'rezar', dispensado: false })
  })
})

describe('guardar a jornada', () => {
  it('devolve o que guardou', () => {
    const store = memoryStore()
    const journey = reachStep(chooseMotive(EMPTY_JOURNEY, 'rezar'), { id: 'comecar-a-rezar', passo: 2, total: 9 }, TODAY)
    persistJourney(journey, store)
    expect(loadJourney(store)).toEqual(journey)
  })

  it('ignora o que não reconhece', () => {
    const store = memoryStore()
    writeJson(store, 'jornada', { motivo: 'outro', parado: { id: 'x', passo: 2, em: TODAY }, feitos: ['voltar', 'x', 'voltar'], dispensado: 'sim' })
    const loaded = loadJourney(store)
    expect(loaded.motivo).toBeNull()
    expect(loaded.parado).toBeNull()
    expect(loaded.dispensado).toBe(false)
  })
})
