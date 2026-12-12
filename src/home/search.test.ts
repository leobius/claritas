import { describe, expect, it } from 'vitest'
import { greeting } from './greeting'
import { matchesQuery, normalize, searchEntries, type SearchEntry } from './search'

const ENTRIES: readonly SearchEntry[] = [
  { kind: 'oracao', id: 'ave', title: 'Ave-Maria', detail: 'Marianas', text: 'Ave Maria, cheia de graça' },
  { kind: 'santo', id: 'gua', title: 'Nossa Senhora de Guadalupe', detail: '12 de dezembro', text: 'Tepeyac, Juan Diego' },
  { kind: 'missa', id: 'gloria', title: 'Glória', detail: 'Ritos iniciais', text: 'Glória a Deus nas alturas' },
]

describe('busca', () => {
  it('ignora acentos e maiúsculas', () => {
    expect(normalize('Glória ÀS')).toBe('gloria as')
    expect(searchEntries(ENTRIES, 'gloria').map((e) => e.id)).toEqual(['gloria'])
  })

  it('exige todos os termos e prioriza o título', () => {
    expect(searchEntries(ENTRIES, 'maria graca').map((e) => e.id)).toEqual(['ave'])
    expect(searchEntries(ENTRIES, 'juan diego')[0].id).toBe('gua')
  })

  it('não busca com consulta vazia ou curta', () => {
    expect(searchEntries(ENTRIES, ' a ')).toEqual([])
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
