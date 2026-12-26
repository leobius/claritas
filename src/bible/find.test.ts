import { describe, expect, it } from 'vitest'
import { findVerses, loadReadyBible } from './find'

const ready = await loadReadyBible()
const places = (query: string) => findVerses(query, ready).map(({ place, label }) => `${place.book} ${place.chapter},${label}`)

describe('busca no texto da Bíblia', () => {
  it('acha as palavras sem acento, e põe primeiro quem as traz juntas', () => {
    expect(places('o verbo se fez carne')[0]).toBe('Jo 1,14')
    expect(places('graca')).toContain('Lc 1,30')
    expect(places('meu pastor').slice(0, 3)).toContain('Sl 22,1')
  })

  it('não acha o que não existe', () => {
    expect(places('bicicleta')).toEqual([])
    expect(places('de')).toEqual([])
  })
})
