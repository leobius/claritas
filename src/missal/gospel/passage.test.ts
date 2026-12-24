import { describe, expect, it } from 'vitest'
import { gospelPassages } from './passage'

const ranges = (cell: string) => gospelPassages(cell).map(({ ranges: list }) => list.map(({ from, to }) => `${from.join(',')}-${to.join(',')}`))

describe('citação do Evangelho', () => {
  it('lê um trecho simples', () => {
    expect(gospelPassages('Lc 1,67-79')).toEqual([{ book: 'Lc', place: '1,67-79', isPartial: false, ranges: [{ from: [1, 67], to: [1, 79] }] }])
  })

  it('pula versículos no ponto', () => {
    expect(ranges('Mt 4,12-17.23-25')).toEqual([['4,12-4,17', '4,23-4,25']])
    expect(ranges('Lc 15,1-3.11-32')).toEqual([['15,1-15,3', '15,11-15,32']])
    expect(ranges('Mt 7,21.24-27')).toEqual([['7,21-7,21', '7,24-7,27']])
  })

  it('passa de um capítulo para outro', () => {
    expect(ranges('Jo 15,26–16,4a')).toEqual([['15,26-16,4']])
    expect(ranges('Mt 9,35–10,1.6-8')).toEqual([['9,35-10,1', '10,6-10,8']])
    expect(ranges('Lc 1,1-4; 4,14-21')).toEqual([['1,1-1,4', '4,14-4,21']])
  })

  it('separa as formas que a Missa permite', () => {
    expect(ranges('Mt 13,1-23 ou 13,1-9')).toEqual([['13,1-13,23'], ['13,1-13,9']])
    expect(ranges('Jo 20,19-23 ou 15,26-27; 16,12-15')).toEqual([['20,19-20,23'], ['15,26-15,27', '16,12-16,15']])
    expect(gospelPassages('Mt 1,16.18-21.24a ou Lc 2,41-51a').map(({ book }) => book)).toEqual(['Mt', 'Lc'])
  })

  it('avisa quando a letra marca meio versículo', () => {
    expect(gospelPassages('Lc 4,14-22a')[0]).toMatchObject({ isPartial: true, ranges: [{ from: [4, 14], to: [4, 22] }] })
  })

  it('não inventa trecho para o que não é Evangelho', () => {
    expect(gospelPassages('Is 9,1-6')).toEqual([])
    expect(gospelPassages('')).toEqual([])
  })
})
