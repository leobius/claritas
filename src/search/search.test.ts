import { describe, expect, it } from 'vitest'
import { searchAll } from './index'
import { termsOf } from './match'

const first = (query: string) => searchAll(query)[0]?.itens[0]?.titulo
const titles = (query: string) => searchAll(query).flatMap(({ itens }) => itens.map(({ titulo }) => titulo))

describe('busca em todo o app', () => {
  it('ignora acento, maiúscula, plural e palavras de ligação', () => {
    expect(termsOf('Velas para a Mãe')).toEqual(['vela', 'mae'])
    expect(titles('SAO JOSE')).toContain('São José')
  })

  it('acha cada tipo de conteúdo pelo nome', () => {
    expect(first('terço')).toMatch(/terço/i)
    expect(first('via sacra')).toBe('Via-Sacra')
    expect(titles('fogueira')).toContain('Fogueira e mastro de São João')
    expect(titles('confissão').some((title) => /confiss/i.test(title))).toBe(true)
    expect(titles('crux fidelis')).toContain('Crux fidelis')
  })

  it('acha oração por um pedaço do texto e santo pelo que viveu', () => {
    expect(titles('cheia de graça')).toContain('Ave-Maria')
    expect(titles('estações da cruz')).toContain('Via-Sacra')
  })

  it('leva à ajuda quem escreve que precisa dela', () => {
    ;['suicídio', 'abuso', 'quero morrer', 'depressão'].forEach((query) => expect(first(query), query).toBe('Preciso de ajuda'))
  })

  it('não traz tudo quando a busca é vazia, curta ou só de ligação', () => {
    expect(searchAll('')).toEqual([])
    expect(searchAll(' a ')).toEqual([])
    expect(searchAll('para com que')).toEqual([])
    expect(searchAll('xyzxyz')).toEqual([])
  })
})
