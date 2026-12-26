import { describe, expect, it } from 'vitest'
import { passagesOf } from './passage'

const ranges = (cell: string) => passagesOf(cell).map(({ ranges: list }) => list.map(({ from, to }) => `${from.join(',')}-${to.join(',')}`))

describe('citação de uma leitura', () => {
  it('lê um trecho simples', () => {
    expect(passagesOf('Lc 1,67-79')).toEqual([{ book: 'Lc', place: '1,67-79', isPartial: false, isRenumbered: false, ranges: [{ from: [1, 67], to: [1, 79] }] }])
  })

  it('pula versículos no ponto e guarda a ordem em que se lê', () => {
    expect(ranges('Mt 4,12-17.23-25')).toEqual([['4,12-4,17', '4,23-4,25']])
    expect(ranges('Mt 7,21.24-27')).toEqual([['7,21-7,21', '7,24-7,27']])
    expect(ranges('Is 38,1-6.21-22.7-8')).toEqual([['38,1-38,6', '38,21-38,22', '38,7-38,8']])
  })

  it('passa de um capítulo para outro', () => {
    expect(ranges('Jo 15,26–16,4a')).toEqual([['15,26-16,4']])
    expect(ranges('Mt 9,35–10,1.6-8')).toEqual([['9,35-10,1', '10,6-10,8']])
    expect(ranges('Lc 1,1-4; 4,14-21')).toEqual([['1,1-1,4', '4,14-4,21']])
    expect(ranges('Nm 13,1-2.25–14,1.26-30.34-35')).toEqual([['13,1-13,2', '13,25-14,1', '14,26-14,30', '14,34-14,35']])
  })

  it('separa as formas que a Missa permite, no mesmo livro ou em outro', () => {
    expect(ranges('Mt 13,1-23 ou 13,1-9')).toEqual([['13,1-13,23'], ['13,1-13,9']])
    expect(ranges('Jo 20,19-23 ou 15,26-27; 16,12-15')).toEqual([['20,19-20,23'], ['15,26-15,27', '16,12-16,15']])
    expect(passagesOf('Mt 1,16.18-21.24a ou Lc 2,41-51a').map(({ book }) => book)).toEqual(['Mt', 'Lc'])
    expect(passagesOf('1Cor 12,3b-7.12-13 ou Rm 8,8-17').map(({ book }) => book)).toEqual(['1Cor', 'Rm'])
  })

  it('avisa quando a letra marca meio versículo, mesmo com várias letras', () => {
    expect(passagesOf('Lc 4,14-22a')[0]).toMatchObject({ isPartial: true, ranges: [{ from: [4, 14], to: [4, 22] }] })
    expect(passagesOf('Dt 32,35cd-36ab.39abcd.41')[0]).toMatchObject({ isPartial: true })
    expect(ranges('Dt 32,35cd-36ab.39abcd.41')).toEqual([['32,35-32,36', '32,39-32,39', '32,41-32,41']])
    expect(passagesOf('Sl 18(19B),8.9.10.11')[0].isPartial).toBe(false)
  })

  it('lê as cartas de um capítulo só, que vêm sem o número dele', () => {
    expect(ranges('Fm 9-10.12-17')).toEqual([['1,9-1,10', '1,12-1,17']])
    expect(ranges('Jd 17.20b-25')).toEqual([['1,17-1,17', '1,20-1,25']])
  })

  it('abre o salmo pelo primeiro número, o da Vulgata, que é o da Ave-Maria', () => {
    expect(ranges('Sl 22(23),1-3a.4.5.6')).toEqual([['22,1-22,3', '22,4-22,4', '22,5-22,5', '22,6-22,6']])
    expect(ranges('Sl 41(42),3.5; 42(43),3.4')).toEqual([['41,3-41,3', '41,5-41,5', '42,3-42,3', '42,4-42,4']])
    expect(ranges('Sl 8,4-5.6-7')).toEqual([['8,4-8,5', '8,6-8,7']])
  })

  it('acerta o versículo nos salmos que uma numeração junta e a outra separa', () => {
    expect(ranges('Sl 115(116B),12-13.17-18')).toEqual([['115,3-115,4', '115,8-115,9']])
    expect(ranges('Sl 113B(115),1-2')).toEqual([['113,9-113,10']])
    expect(ranges('Sl 147(147B),12-13')).toEqual([['147,1-147,2']])
    expect(ranges('Sl 9B(10),1-2')).toEqual([['9,22-9,23']])
    expect(passagesOf('Sl 115(116B),12-13')[0].isRenumbered).toBe(true)
    expect(passagesOf('Sl 114(116A),1-2')[0].isRenumbered).toBe(false)
  })

  it('usa o lugar da Ave-Maria quando ela conta diferente', () => {
    expect(ranges('Os 14,2-10')).toEqual([['14,1-14,9']])
    expect(passagesOf('Os 14,2-10')[0]).toMatchObject({ place: '14,2-10', isRenumbered: true })
  })

  it('não inventa trecho para célula vazia', () => {
    expect(passagesOf('')).toEqual([])
  })
})
