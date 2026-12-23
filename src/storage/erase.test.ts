import { describe, expect, it } from 'vitest'
import { eraseEverything } from './erase'

function fakeStorage(initial: Readonly<Record<string, string>>) {
  const data = new Map(Object.entries(initial))
  return {
    get length() {
      return data.size
    },
    key: (index: number) => [...data.keys()][index] ?? null,
    removeItem: (key: string) => void data.delete(key),
    names: () => [...data.keys()],
  }
}

describe('apagar tudo', () => {
  it('tira do aparelho tudo o que é da Claritas e não toca no resto', () => {
    const storage = fakeStorage({ 'missario:caderno': '{}', 'missario:pessoas': '[]', outra: '1', 'missario:salvos': '[]' })
    expect(eraseEverything(storage)).toBe(true)
    expect(storage.names()).toEqual(['outra'])
  })

  it('avisa quando o aparelho não deixa apagar', () => {
    const broken = { length: 1, key: () => 'missario:caderno', removeItem: () => { throw new Error('bloqueado') } }
    expect(eraseEverything(broken)).toBe(false)
    expect(eraseEverything(undefined)).toBe(false)
  })
})
