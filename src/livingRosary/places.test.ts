import { describe, expect, it } from 'vitest'
import { decadeWalk, PLACES, placeAt } from './places'

describe('os vinte lugares do Rosário Vivo', () => {
  it('são vinte, um para cada mistério, sem repetir', () => {
    expect(PLACES).toHaveLength(20)
    expect(new Set(PLACES.map(({ misterio }) => misterio.titulo)).size).toBe(20)
    expect(PLACES.map(({ lugar }) => lugar)).toEqual(Array.from({ length: 20 }, (_, index) => index + 1))
  })

  it('cada terço reza pelos cinco continentes, na ordem do roteiro das Pontifícias Obras Missionárias', () => {
    const continents = ['pela África', 'pela América', 'pela Europa', 'pela Oceania', 'pela Ásia']
    for (const start of [0, 5, 10, 15]) expect(PLACES.slice(start, start + 5).map(({ por }) => por)).toEqual(continents)
  })

  it('diz o nome do mistério por extenso', () => {
    expect(placeAt(1)?.nome).toBe('1º mistério gozoso')
    expect(placeAt(20)?.nome).toBe('5º mistério glorioso')
    expect(placeAt(0)).toBeUndefined()
    expect(placeAt(21)).toBeUndefined()
  })

  it('a dezena é a tradicional: um Pai-Nosso, dez Ave-Marias e um Glória', () => {
    const place = placeAt(3)
    if (!place) throw new Error('lugar 3')
    const prayers = decadeWalk(place).map(({ prayerId }) => prayerId)
    expect(prayers[0]).toBe('sinal-da-cruz')
    expect(prayers.filter((id) => id === 'pai-nosso')).toHaveLength(1)
    expect(prayers.filter((id) => id === 'ave-maria')).toHaveLength(10)
    expect(prayers.filter((id) => id === 'gloria-ao-pai')).toHaveLength(1)
    expect(prayers.at(-1)).toBe('sinal-da-cruz')
    expect(decadeWalk(place).every(({ misterio }) => misterio === undefined || misterio === 2)).toBe(true)
  })
})
