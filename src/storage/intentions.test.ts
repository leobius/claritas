import { describe, expect, it } from 'vitest'
import { addIntention, INTENTION_NAME_MAX, loadIntentions, parseIntentions, persistIntentions, removeIntention } from './intentions'
import { memoryStore } from './store'

describe('pessoas por quem se reza', () => {
  it('acrescenta com um número próprio e tira só quem foi pedido', () => {
    const two = addIntention(addIntention([], { nome: '  Ana ', tipo: 'querida' }), { nome: 'Vô João', tipo: 'partiu', dia: '05-12' })
    expect(two).toEqual([
      { id: 1, nome: 'Ana', tipo: 'querida' },
      { id: 2, nome: 'Vô João', tipo: 'partiu', dia: '05-12' },
    ])
    const one = removeIntention(two, 1)
    expect(one.map((item) => item.nome)).toEqual(['Vô João'])
    expect(addIntention(one, { nome: 'Bia', tipo: 'doente' }).map((item) => item.id)).toEqual([2, 3])
  })

  it('não guarda nome vazio e corta nome comprido demais', () => {
    expect(addIntention([], { nome: '   ', tipo: 'querida' })).toEqual([])
    expect(addIntention([], { nome: 'a'.repeat(80), tipo: 'querida' })[0].nome).toHaveLength(INTENTION_NAME_MAX)
  })

  it('lê do aparelho só o que faz sentido', () => {
    const raw = [{ id: 1, nome: 'Ana', tipo: 'querida' }, { id: 1, nome: 'Repetida', tipo: 'querida' }, { id: 2, nome: 'X', tipo: 'inventado' }, { id: 'a', nome: 'Y', tipo: 'doente' }, null, { id: 3, nome: 'Rui', tipo: 'partiu', dia: '02-31' }]
    expect(parseIntentions(raw)).toEqual([
      { id: 1, nome: 'Ana', tipo: 'querida' },
      { id: 3, nome: 'Rui', tipo: 'partiu' },
    ])
    expect(parseIntentions('nada')).toEqual([])
  })

  it('guarda e traz de volta', () => {
    const store = memoryStore()
    const items = addIntention([], { nome: 'Ana', tipo: 'triste' })
    expect(persistIntentions(items, store)).toBe(true)
    expect(loadIntentions(store)).toEqual(items)
  })
})
