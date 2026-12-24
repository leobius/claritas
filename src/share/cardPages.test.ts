import { describe, expect, it } from 'vitest'
import { fewestPages, heightOf, layOut, paginate, type Piece } from './cardPages'

const piece = (height: number, keepsNext = false): Piece => ({ height, gapBefore: 10, keepsNext })

describe('paginate', () => {
  it('deixa tudo numa página quando cabe', () => {
    expect(paginate([piece(100), piece(100)], 300, 500)).toHaveLength(1)
  })

  it('não perde nem repete nada, e mantém a ordem', () => {
    const pieces = [piece(100), piece(200), piece(300), piece(150), piece(90)]
    expect(paginate(pieces, 300, 400).flat()).toEqual(pieces)
  })

  it('nenhuma página passa do espaço que tem', () => {
    const pages = paginate([piece(250), piece(200), piece(300), piece(150), piece(90)], 300, 460)
    expect(heightOf(pages[0])).toBeLessThanOrEqual(300)
    pages.slice(1).forEach((page) => expect(heightOf(page)).toBeLessThanOrEqual(460))
  })

  it('o título de uma parte nunca fica sozinho no fim da página', () => {
    const heading = piece(30, true)
    const pages = paginate([piece(250), heading, piece(200)], 300, 500)
    expect(pages[1][0]).toBe(heading)
  })

  it('reparte o texto por igual em vez de deixar a última página quase vazia', () => {
    const pages = paginate([piece(200), piece(150), piece(150), piece(150), piece(150)], 200, 490)
    expect(pages.map((page) => page.length)).toEqual([1, 2, 2])
  })
})

describe('fewestPages', () => {
  const lay = (height: number) => layOut([piece(100), piece(height)], 300, 500)

  it('fica com a primeira opção quando as outras não poupam página', () => {
    const large = lay(150)
    expect(fewestPages([large, lay(120)])).toBe(large.pages)
  })

  it('troca de opção quando isso poupa uma página', () => {
    const small = lay(180)
    expect(fewestPages([lay(250), small])).toBe(small.pages)
  })

  it('recusa a opção em que o começo não cabe na primeira página', () => {
    const tooTall = layOut([piece(200, true), piece(150)], 300, 500)
    const fitting = layOut([piece(120, true), piece(120), piece(400)], 300, 500)
    expect(fewestPages([tooTall, fitting])).toBe(fitting.pages)
    expect(fewestPages([tooTall])).toBeUndefined()
  })
})
