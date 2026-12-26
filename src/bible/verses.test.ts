import { describe, expect, it } from 'vitest'
import { holdsVerse, joinVerses, passageId, passageOf, passageTitle } from './verses'

describe('versículos escolhidos', () => {
  it('junta os seguidos e separa os outros com ponto', () => {
    expect(joinVerses([17, 16, 19, 16])).toBe('16-17.19')
    expect(joinVerses([5])).toBe('5')
  })

  it('vai e volta da citação, também no livro de um capítulo só', () => {
    const passage = { place: { book: 'Jo', chapter: 3 }, verses: [16, 17, 19] }
    expect(passageId(passage)).toBe('Jo 3,16-17.19')
    expect(passageOf('Jo 3,16-17.19')).toEqual(passage)
    expect(passageTitle(passage)).toBe('João 3,16-17.19')
    expect(passageTitle({ place: { book: 'Fm', chapter: 1 }, verses: [6] })).toBe('Filêmon 6')
  })

  it('recusa o que não é citação da Bíblia', () => {
    for (const wrong of ['Jo 3', 'Jo 99,1', 'Xx 1,1', 'Jo 3,', '', 'Jo 3,a']) expect(passageOf(wrong), wrong).toBeUndefined()
  })

  it('o versículo que a edição mudou de capítulo não se confunde com o de mesmo número', () => {
    expect(holdsVerse('5-6', 6)).toBe(true)
    expect(holdsVerse('41,6', 6)).toBe(false)
    expect(holdsVerse('6', undefined)).toBe(false)
  })
})
