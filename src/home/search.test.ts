import { describe, expect, it } from 'vitest'
import { greeting } from './greeting'
import { matchesQuery, normalize } from './search'

describe('busca', () => {
  it('ignora acentos e maiúsculas', () => {
    expect(normalize('Glória ÀS')).toBe('gloria as')
  })
})

describe('saudação', () => {
  it('muda com a hora e usa o nome quando há', () => {
    expect(greeting(8, 'Ana')).toBe('Bom dia, Ana')
    expect(greeting(14, '')).toBe('Boa tarde')
    expect(greeting(22, '')).toBe('Boa noite')
    expect(greeting(3, '')).toBe('Boa noite')
  })
})

describe('filtro simples', () => {
  it('aceita tudo com consulta vazia e exige todos os termos', () => {
    expect(matchesQuery(['Santa Luzia', 'protetora dos olhos'], '')).toBe(true)
    expect(matchesQuery(['Santa Luzia', 'protetora dos olhos'], 'luzia OLHOS')).toBe(true)
    expect(matchesQuery(['São José', '19 de março'], 'jose marco')).toBe(true)
    expect(matchesQuery(['São José'], 'luzia')).toBe(false)
  })
})
