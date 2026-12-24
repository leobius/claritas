import { describe, expect, it } from 'vitest'
import { loadMemories, MEMORY_MAX, mergeMemories, parseMemories, persistMemories, writeMemory } from './memories'
import { memoryStore } from './store'

describe('o que os avós contaram', () => {
  it('guarda, troca e apaga pelo costume', () => {
    const one = writeMemory({}, 'folia-de-reis', 'O vô tocava caixa.')
    const two = writeMemory(one, 'folia-de-reis', 'O vô tocava caixa em Minas.')
    expect(one).toEqual({ 'folia-de-reis': 'O vô tocava caixa.' })
    expect(two).toEqual({ 'folia-de-reis': 'O vô tocava caixa em Minas.' })
    expect(writeMemory(two, 'folia-de-reis', '  ')).toEqual({})
  })

  it('lê de volta e ignora o que não reconhece', () => {
    const store = memoryStore()
    persistMemories({ angelus: 'O sino tocava às seis.' }, store)
    expect(loadMemories(store)).toEqual({ angelus: 'O sino tocava às seis.' })
    expect(parseMemories({ angelus: 3, '<b>': 'x', promessa: '' })).toEqual({})
  })

  it('o limite é de quem escreve, e a junção de duas histórias longas não perde nada', () => {
    expect(writeMemory({}, 'angelus', 'a'.repeat(MEMORY_MAX + 5)).angelus).toHaveLength(MEMORY_MAX)
    const mine = 'a'.repeat(1500)
    const theirs = 'b'.repeat(1500)
    const store = memoryStore()
    persistMemories(mergeMemories({ angelus: mine }, { angelus: theirs }), store)
    const joined = loadMemories(store)
    expect(joined.angelus).toBe(`${mine}\n\n${theirs}`)
    expect(writeMemory(joined, 'angelus', joined.angelus.slice(0, -1)).angelus).toHaveLength(3001)
  })

  it('ao trazer uma cópia, junta as histórias sem repetir', () => {
    expect(mergeMemories({ angelus: 'Um.' }, { angelus: 'Dois.', promessa: 'Três.' })).toEqual({ angelus: 'Um.\n\nDois.', promessa: 'Três.' })
    expect(mergeMemories({ angelus: 'Um. Dois.' }, { angelus: 'Um.' })).toEqual({ angelus: 'Um. Dois.' })
  })
})
