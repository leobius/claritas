import { describe, expect, it } from 'vitest'
import { loadBibleStop, moveBibleStop, persistBibleStop } from './bibleStop'
import { memoryStore } from './store'

describe('onde a leitura da Bíblia parou', () => {
  it('guarda o capítulo e devolve depois', () => {
    const store = memoryStore()
    expect(loadBibleStop(store)).toBeNull()
    expect(persistBibleStop({ book: 'Lc', chapter: 15 }, store)).toBe(true)
    expect(loadBibleStop(store)).toEqual({ book: 'Lc', chapter: 15 })
    persistBibleStop({ book: 'Lc', chapter: 15, verse: 11 }, store)
    expect(store.getItem('missario:biblia-parada')).toBe('"Lc 15,11"')
    expect(loadBibleStop(store)).toEqual({ book: 'Lc', chapter: 15, verse: 11 })
  })

  it('esquece o que não existe na Bíblia', () => {
    const store = memoryStore()
    for (const wrong of ['"Lc 25"', '"Xx 1"', '7', 'null', '{']) {
      store.setItem('missario:biblia-parada', wrong)
      expect(loadBibleStop(store), wrong).toBeNull()
    }
  })
})

describe('mudar a parada', () => {
  const stop = { book: 'Jo', chapter: 3, verse: 16 }

  it('no mesmo versículo, devolve a mesma, para não gravar outra vez', () => {
    expect(moveBibleStop(stop, { ...stop })).toBe(stop)
  })

  it('em outro versículo, ou da primeira vez, devolve a nova', () => {
    expect(moveBibleStop(stop, { ...stop, verse: 17 })).toEqual({ ...stop, verse: 17 })
    expect(moveBibleStop(null, stop)).toEqual(stop)
  })
})
