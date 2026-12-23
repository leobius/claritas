import { describe, expect, it } from 'vitest'
import { memoryStore, readJson, writeJson, type KeyValueStore } from './store'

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
