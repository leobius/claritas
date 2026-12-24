import { describe, expect, it } from 'vitest'
import { memoryStore, readDamaged, readJson, writeJson, type KeyValueStore } from './store'

describe('store', () => {
  it('grava e lê JSON com prefixo', () => {
    const store = memoryStore()
    expect(writeJson(store, 'x', { a: 1 })).toBe(true)
    expect(store.getItem('missario:x')).toBe('{"a":1}')
    expect(readJson(store, 'x')).toEqual({ a: 1 })
  })

  it('devolve undefined para JSON inválido ou ausente', () => {
    const store = memoryStore({ 'missario:x': '{quebrado' })
    expect(readJson(store, 'x')).toBeUndefined()
    expect(readJson(store, 'y')).toBeUndefined()
    expect(readJson(undefined, 'x')).toBeUndefined()
  })

  it('guarda à parte o texto que não abre, antes que algo seja gravado por cima', () => {
    const store = memoryStore({ 'missario:caderno': '{"2027-01-03":{"depois":"obrig' })
    readJson(store, 'caderno')
    readJson(store, 'caderno')
    writeJson(store, 'caderno', {})
    expect(readDamaged(store)).toEqual({ caderno: '{"2027-01-03":{"depois":"obrig' })
  })

  it('um segundo dano não apaga o primeiro', () => {
    const store = memoryStore({ 'missario:caderno': '{"um' })
    readJson(store, 'caderno')
    store.setItem('missario:caderno', '{"dois')
    readJson(store, 'caderno')
    expect(readDamaged(store).caderno).toBe('{"um\n{"dois')
    expect(readDamaged(memoryStore())).toEqual({})
  })

  it('não lança quando o armazenamento falha', () => {
    const failing: KeyValueStore = {
      getItem: () => {
        throw new Error('bloqueado')
      },
      removeItem: () => undefined,
      setItem: () => {
        throw new Error('cheio')
      },
    }
    expect(readJson(failing, 'x')).toBeUndefined()
    expect(writeJson(failing, 'x', 1)).toBe(false)
    expect(writeJson(undefined, 'x', 1)).toBe(false)
  })
})
