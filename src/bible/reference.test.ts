import { describe, expect, it } from 'vitest'
import { referencesIn } from './reference'

const found = (query: string) => referencesIn(query).map(({ place, verses }) => `${place.book} ${place.chapter}${verses ? `,${verses.join('-')}` : ''}`)

describe('citações escritas na busca', () => {
  it('entende o jeito que cada um escreve', () => {
    for (const query of ['Jo 3,16', 'jo 3 16', 'João 3:16', 'joao 3.16', 'evangelho de São João 3,16']) expect(found(query), query).toEqual(['Jo 3,16-16'])
    for (const query of ['1Cor 13', '1 cor 13', '1 Coríntios 13', 'primeira coríntios 13', '1ª coríntios 13', 'carta aos 1 corintios 13']) expect(found(query), query).toEqual(['1Cor 13'])
    expect(found('Lucas 1, 46-55')).toEqual(['Lc 1,46-55'])
    expect(found('gene 1')).toEqual(['Gn 1'])
    expect(found('atos 2,1')).toEqual(['At 2,1-1'])
    expect(found('Jó 3')).toEqual(['Jó 3'])
    expect(found('judas 5')).toEqual(['Jd 1,5-5'])
  })

  it('o salmo pedido pelo número de outra Bíblia vem primeiro, e o daqui depois', () => {
    expect(found('salmo 23')).toEqual(['Sl 22', 'Sl 23'])
    expect(found('sl 91,1')).toEqual(['Sl 90,1-1', 'Sl 91,1-1'])
    expect(found('salmos 116')).toEqual(['Sl 114', 'Sl 115', 'Sl 116'])
    expect(found('salmo 3')).toEqual(['Sl 3'])
    expect(found('salmo 150')).toEqual(['Sl 150'])
    expect(referencesIn('salmo 23')[0].note).toBe('Em outras Bíblias, Salmo 23')
  })

  it('não inventa livro nem capítulo', () => {
    for (const query of ['João 30', 'joao', 'cor 13', 'xyz 3', '3,16', '', 'novena 9', 'salmo 200']) expect(found(query), query).toEqual([])
  })
})
