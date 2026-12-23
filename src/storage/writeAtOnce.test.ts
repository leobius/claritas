import { describe, expect, it, vi } from 'vitest'
import { memoryStore, type KeyValueStore } from './store'
import { writeAtOnce } from './writeAtOnce'

function smallStore(limit: number, initial: Readonly<Record<string, string>>): KeyValueStore {
  const store = memoryStore(initial)
  return {
    ...store,
    setItem: (key, value) => {
      if (value.length > limit) throw new Error('cheio')
      store.setItem(key, value)
    },
  }
}

describe('gravar tudo de uma vez', () => {
  it('grava cada parte quando há espaço', () => {
    const store = memoryStore({ a: '1' })
    const done = writeAtOnce(store, (draft) => {
      draft.setItem('a', '2')
      draft.setItem('b', '3')
    })
    expect([done, store.getItem('a'), store.getItem('b')]).toEqual([true, '2', '3'])
  })

  it('se faltar espaço no meio, tudo volta a ser como era', () => {
    const silence = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const store = smallStore(3, { a: '1' })
    const done = writeAtOnce(store, (draft) => {
      draft.setItem('a', '2')
      draft.setItem('novo', '3')
      draft.setItem('grande', 'muito texto')
    })
    expect([done, store.getItem('a'), store.getItem('novo'), store.getItem('grande')]).toEqual([false, '1', null, null])
    silence.mockRestore()
  })

  it('sem lugar para gravar, avisa', () => {
    expect(writeAtOnce(undefined, () => undefined)).toBe(false)
  })
})
