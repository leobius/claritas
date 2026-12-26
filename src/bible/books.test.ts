import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { BIBLE_NOTES } from './notes'
import { BOOKS, bookById, bookTitle, chapterTitle, neighbors, placeId, placeOf, testamentOf, TESTAMENTS } from './books'

const CANON =
  'Gn50 Ex40 Lv27 Nm36 Dt34 Js24 Jz21 Rt4 1Sm31 2Sm24 1Rs22 2Rs25 1Cr29 2Cr36 Esd10 Ne13 Tb14 Jt16 Est16 1Mc16 2Mc15 Jó42 Sl150 Pr31 Ecl12 Ct8 Sb19 Eclo51 ' +
  'Is66 Jr52 Lm5 Br6 Ez48 Dn14 Os14 Jl4 Am9 Ab1 Jn4 Mq7 Na3 Hab3 Sf3 Ag2 Zc14 Ml3 ' +
  'Mt28 Mc16 Lc24 Jo21 At28 Rm16 1Cor16 2Cor13 Gl6 Ef6 Fl4 Cl4 1Ts5 2Ts3 1Tm6 2Tm4 Tt3 Fm1 Hb13 Tg5 1Pd5 2Pd3 1Jo5 2Jo1 3Jo1 Jd1 Ap22'

describe('livros da Bíblia', () => {
  it('são os 73 do cânon católico, na ordem, com os capítulos de cada um', () => {
    expect(BOOKS).toHaveLength(73)
    expect(BOOKS.map(({ id, chapters }) => `${id}${chapters}`).join(' ')).toBe(CANON)
    expect(TESTAMENTS.map(({ groups }) => groups.flatMap(({ books }) => books).length)).toEqual([46, 27])
  })

  it('vêm nos grupos de sempre', () => {
    expect(TESTAMENTS.map(({ groups }) => groups.map(({ title, books }) => `${title} ${books.length}`))).toEqual([
      ['Pentateuco 5', 'Históricos 16', 'Sapienciais 7', 'Proféticos 18'],
      ['Evangelhos 4', 'Atos 1', 'Cartas 21', 'Apocalipse 1'],
    ])
    expect(testamentOf('Sb').title).toBe('Antigo Testamento')
    expect(testamentOf('Tt').title).toBe('Novo Testamento')
  })

  it('têm nome por extenso, e o salmo aberto fica no singular', () => {
    expect(BOOKS.filter(({ id }) => bookTitle(id) === id).map(({ id }) => id)).toEqual(['Jó'])
    expect(bookTitle('Sl')).toBe('Salmos')
    expect(chapterTitle({ book: 'Sl', chapter: 22 })).toBe('Salmo 22')
    expect(chapterTitle({ book: '1Cor', chapter: 13 })).toBe('1ª Coríntios 13')
    expect(chapterTitle({ book: 'Fm', chapter: 1 })).toBe('Filêmon')
  })

  it('o endereço do capítulo vai e volta, e o que não existe é recusado', () => {
    for (const { id, chapters } of BOOKS) expect(placeOf(placeId({ book: id, chapter: chapters }))).toEqual({ book: id, chapter: chapters })
    for (const wrong of ['', 'Gn', 'Gn 0', 'Gn 51', 'Gn x', 'Gn 1.5', 'Xx 1']) expect(placeOf(wrong), wrong).toBeUndefined()
    expect(bookById('Xx')).toBeUndefined()
  })

  it('o capítulo seguinte e o anterior passam de um livro para o outro', () => {
    expect(neighbors({ book: 'Gn', chapter: 1 })).toEqual({ previous: undefined, next: { book: 'Gn', chapter: 2 } })
    expect(neighbors({ book: 'Ex', chapter: 1 }).previous).toEqual({ book: 'Gn', chapter: 50 })
    expect(neighbors({ book: 'Ml', chapter: 3 }).next).toEqual({ book: 'Mt', chapter: 1 })
    expect(neighbors({ book: 'Ap', chapter: 22 })).toEqual({ previous: { book: 'Ap', chapter: 21 }, next: undefined })
  })

  it('os textos da tela seguem o jeito de escrever do app', () => {
    const lines = TESTAMENTS.flatMap(({ groups }) => groups.map(({ line }) => line))
    expect([...lines, ...Object.values(BIBLE_NOTES)].flatMap((text) => copyProblems(text, { min: 10, max: 190 }))).toEqual([])
  })
})
