import { describe, expect, it } from 'vitest'
import list from '../../public/dados/igrejas.json?raw'
import { fold } from '../text/fold'
import { distanceKm, distanceLabel, mapLink, nearestChurches, phoneLabel, placeLabel, readDirectory, RESULTS_MAX, searchChurches, type DirectoryFile } from './directory'

const SAMPLE: DirectoryFile = {
  cidades: [
    ['Aparecida', 'SP'],
    ['São João del Rei', 'MG'],
  ],
  igrejas: [
    ['a1', 'Capela N. Sra. das Dores', 0, 'Rua A, 1', -22.85, -45.23, ''],
    ['a2', 'Paróquia Nossa Senhora das Dores', 0, '', -22.9, -45.3, '1231041000'],
    ['b1', 'Igreja São Francisco de Assis', 1, 'Praça B', -21.13, -44.26, ''],
  ],
}
const directory = readDirectory(SAMPLE)
const ids = (query: string) => searchChurches(directory, query).map(({ church }) => church.id)
const file = JSON.parse(list) as DirectoryFile

describe('busca de Igrejas', () => {
  it('acha sem acento, por pedaço da palavra e pela cidade, com a paróquia primeiro', () => {
    expect(ids('nossa senhora dores')).toEqual(['a2', 'a1'])
    expect(ids('sao joao del')).toEqual(['b1'])
    expect(ids('francisco mg')).toEqual(['b1'])
  })

  it('não procura com quase nada escrito', () => {
    expect(ids('a')).toEqual([])
    expect(ids('das de')).toEqual([])
  })

  it('ordena pela distância e deixa de fora o que é longe', () => {
    const near = nearestChurches(directory, { lat: -22.85, lon: -45.23 })
    expect(near.map(({ church }) => church.id)).toEqual(['a1', 'a2'])
    expect(distanceKm({ lat: -23.55, lon: -46.63 }, { lat: -22.91, lon: -43.17 })).toBeCloseTo(360, -1)
    expect([distanceLabel(0.4), distanceLabel(8.7)]).toEqual(['a menos de 1 km', 'a uns 9 km'])
  })

  it('mostra endereço, telefone e mapa', () => {
    const [{ church }] = searchChurches(directory, 'capela dores')
    expect(placeLabel(church)).toBe('Rua A, 1 · Aparecida, SP')
    expect(mapLink(church)).toContain('Capela%20N.%20Sra.%20das%20Dores')
    expect([phoneLabel('1231041000'), phoneLabel('12987654321')]).toEqual(['(12) 3104-1000', '(12) 98765-4321'])
  })
})

describe('lista de Igrejas do Brasil', () => {
  it('cobre o país inteiro, com códigos únicos', () => {
    expect(file.igrejas.length).toBeGreaterThan(20_000)
    expect(new Set(file.igrejas.map(([id]) => id)).size).toBe(file.igrejas.length)
    expect(new Set(file.cidades.map(([, uf]) => uf)).size).toBe(27)
  })

  it('tem só Igrejas católicas', () => {
    const others = /\b(evangelic[oa]|luteran[oa]|anglican[oa]|presbiterian[oa]|metodista|adventista|pentecostal|quadrangular|assembleia de deus|igreja batista|congregacao crista|universal do reino|ortodox[oa]|espirita|umbanda|icab|brasileira)\b/
    expect(file.igrejas.filter(([, name]) => others.test(fold(name))).map(([, name]) => name)).toEqual([])
  })

  it('a busca responde com poucos resultados', () => {
    expect(searchChurches(readDirectory(file), 'são josé')).toHaveLength(RESULTS_MAX)
  })
})
