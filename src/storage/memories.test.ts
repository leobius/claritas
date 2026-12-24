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
    expect(parseMemories({ angelus: 'a'.repeat(MEMORY_MAX + 5) }).angelus).toHaveLength(MEMORY_MAX)
  })

  it('ao trazer uma cópia, junta as histórias sem repetir', () => {
    expect(mergeMemories({ angelus: 'Um.' }, { angelus: 'Dois.', promessa: 'Três.' })).toEqual({ angelus: 'Um.\n\nDois.', promessa: 'Três.' })
    expect(mergeMemories({ angelus: 'Um. Dois.' }, { angelus: 'Um.' })).toEqual({ angelus: 'Um. Dois.' })
  })
})
