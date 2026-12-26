import { describe, expect, it } from 'vitest'
import { MASS_PARTS } from '../missal'
import { piecesOf } from './inText'

const wordsIn = (text: string) => piecesOf(text).flatMap(({ word }) => (word ? [word.id] : []))

describe('palavras do glossário dentro de um texto', () => {
  it('marca só a primeira vez de cada palavra e não perde nenhuma letra', () => {
    const text = 'A hóstia e o cálice. Depois, a hóstia. As ladainhas, no plural.'
    expect(piecesOf(text).map(({ text: words }) => words).join('')).toBe(text)
    expect(wordsIn(text)).toEqual(['hostia', 'calice', 'ladainha'])
  })

  it('não confunde pedaço de palavra, nem sublinha o que todos conhecem', () => {
    expect(wordsIn('O navegador foi ao altar com o padre, na paróquia.')).toEqual([])
    expect(piecesOf('')).toEqual([])
  })

  it('ajuda no guia da Missa', () => {
    const helped = MASS_PARTS.filter(({ oQueAcontece }) => wordsIn(oQueAcontece).length > 0)
    expect(helped.length).toBeGreaterThan(10)
    expect(MASS_PARTS.every(({ oQueAcontece }) => piecesOf(oQueAcontece).map(({ text }) => text).join('') === oQueAcontece)).toBe(true)
  })
})
