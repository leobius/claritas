import { describe, expect, it } from 'vitest'
import { searchAll } from './index'
import { termsOf } from './match'

const first = (query: string) => searchAll(query)[0]?.itens[0]?.titulo
const titles = (query: string) => searchAll(query).flatMap(({ itens }) => itens.map(({ titulo }) => titulo))

describe('busca em todo o app', () => {
  it('ignora acento, maiúscula, plural e palavras de ligação', () => {
    expect(termsOf('Velas para a Mãe').map(([base]) => base)).toEqual(['vela', 'mae'])
    expect(titles('SAO JOSE')).toContain('São José')
  })

  it('acha cada tipo de conteúdo pelo nome', () => {
    expect(first('terço')).toMatch(/terço/i)
    expect(first('via sacra')).toBe('Via-Sacra')
    expect(titles('fogueira')).toContain('Fogueira e mastro de São João')
    expect(titles('confissão').some((title) => /confiss/i.test(title))).toBe(true)
    expect(titles('locus iste')).toContain('Locus iste')
  })

  it('acha oração por um pedaço do texto e santo pelo que viveu', () => {
    expect(titles('cheia de graça')).toContain('Ave-Maria')
    expect(titles('estações da cruz')).toContain('Via-Sacra')
  })

  it('leva à ajuda quem escreve que precisa dela, com as palavras que tiver', () => {
    const calls = [
      'suicídio', 'abuso', 'quero morrer', 'depressão', 'não quero mais viver', 'vontade de morrer', 'me suicidar', 'quero sumir', 'estou sofrendo abuso',
      'apanho em casa', 'meu pai me bate', 'tenho medo do meu padrasto', 'me cortei', 'cansei de viver', 'não aguento mais', 'quero me matar',
    ]
    calls.forEach((query) => expect(first(query), query).toBe('Preciso de ajuda'))
  })

  it('não confunde com pedido de ajuda quem procura outra coisa', () => {
    ;['quero me batizar', 'viver a Quaresma', 'boa morte', 'como rezar o terço', 'medo', 'apanhar flores', 'Nossa Senhora do Perpétuo Socorro'].forEach((query) => expect(first(query), query).not.toBe('Preciso de ajuda'))
  })

  it('acha no plural e no singular', () => {
    expect(titles('confissões')).toEqual(expect.arrayContaining(titles('confissão').slice(0, 1)))
    expect(titles('procissões').length).toBeGreaterThan(0)
    expect(titles('orações da manhã')).toEqual(expect.arrayContaining(titles('oração da manhã').slice(0, 2)))
    expect(titles('animal')).toEqual(expect.arrayContaining(titles('animais').slice(0, 2)))
  })

  it('acha pergunta feita com começo, e todo lugar do app pelo nome', () => {
    expect(titles('como rezar o terço')).toContain('Rezar o terço')
    ;['Meu dia com Deus', 'Rezar junto', 'Rosário Vivo', 'Rezar por alguém', 'Novenas', 'Caderno da Santa Missa', 'Salvos', 'Ajustes', 'Liturgia do dia', 'Minha paróquia', 'Santo de devoção', 'Preciso de ajuda'].forEach((place) => expect(titles(place), place).toContain(place))
    expect(first('ajustes')).toBe('Ajustes')
    expect(titles('caderno')).toContain('Caderno da Santa Missa')
    expect(titles('Evangelho do dia')).toContain('Liturgia do dia')
  })

  it('o mural e a conta só aparecem na versão que tem conta', () => {
    const online = (query: string) => searchAll(query, { hasCloud: true }).flatMap(({ itens }) => itens.map(({ titulo }) => titulo))
    expect(titles('mural de orações')).not.toContain('Mural de orações')
    expect(online('mural de orações')).toContain('Mural de orações')
    expect(titles('login')).not.toContain('Sua conta')
    expect(online('login')).toContain('Sua conta')
  })

  it('o que se reza e se vive vem antes da definição, e a palavra é achada pelo nome do povo', () => {
    expect(first('ladainha')).toBe('Ladainha de Nossa Senhora')
    expect(first('escapulário')).toBe('Escapulário do Carmo')
    expect(first('confissão')).toBe('A confissão, passo a passo')
    expect(titles('ladainha')).toContain('Ladainha')
    expect(titles('confissão')).toContain('A Confissão')
    expect(first('catecismo')).toBe('Catecismo da Igreja Católica')
    expect(['INRI', 'camauro', 'turíbulo', 'cajado'].map(first)).toEqual(['INRI', 'Camauro', 'Turíbulo', 'Báculo'])
  })

  it('acha o livro da Bíblia pelo nome, pela sigla e por outros nomes', () => {
    expect(first('bíblia')).toBe('Bíblia')
    expect(first('antigo testamento')).toBe('Bíblia')
    expect(first('gênesis')).toBe('Gênesis')
    expect(first('jó')).toBe('Jó')
    expect(first('1 coríntios')).toBe('1ª Coríntios')
    expect(first('primeira aos coríntios')).toBe('1ª Coríntios')
    expect(first('cântico dos cânticos')).toBe('Cântico dos Cânticos')
    ;[['1Cor', '1ª Coríntios'], ['2Mc', '2º Macabeus'], ['Eclo', 'Eclesiástico'], ['Hab', 'Habacuc'], ['sirácida', 'Eclesiástico'], ['evangelho de lucas', 'Evangelho de Lucas'], ['João', 'Evangelho de João']].forEach(([query, book]) => expect(titles(query), query).toContain(book))
  })

  it('quem procura um santo pelo nome encontra o santo antes do livro da Bíblia', () => {
    const place = (name: string, id: string) => searchAll(name).findIndex((group) => group.id === id)
    ;['João', 'Lucas', 'Marcos', 'Mateus', 'Pedro', 'Tiago', 'Judas'].forEach((name) => {
      expect(place(name, 'santos'), name).toBeGreaterThanOrEqual(0)
      expect(place(name, 'santos'), name).toBeLessThan(place(name, 'biblia'))
    })
  })

  it('não traz tudo quando a busca é vazia, curta ou só de ligação', () => {
    expect(searchAll('')).toEqual([])
    expect(searchAll(' a ')).toEqual([])
    expect(searchAll('para com que')).toEqual([])
    expect(searchAll('xyzxyz')).toEqual([])
  })
})
