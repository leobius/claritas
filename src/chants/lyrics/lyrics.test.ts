import { describe, expect, it } from 'vitest'
import { copyProblems } from '../../text/copyCheck'
import { CHANTS } from '../catalog'
import { LYRICS, lyricsFor } from '.'

describe('letra dos cantos', () => {
  it('todo canto do app tem a letra em latim e em português, linha por linha', () => {
    expect(LYRICS.map((lyrics) => lyrics.slug).sort()).toEqual(CHANTS.map((chant) => chant.slug).sort())
    for (const lyrics of LYRICS) {
      expect(lyrics.estrofes.length, lyrics.slug).toBeGreaterThan(0)
      for (const line of lyrics.estrofes.flat()) {
        expect(line.la.trim(), lyrics.slug).toBe(line.la)
        expect(line.pt.trim(), lyrics.slug).toBe(line.pt)
        expect(line.la.length * line.pt.length, lyrics.slug).toBeGreaterThan(0)
      }
    }
    expect(lyricsFor('nao-existe')).toBeUndefined()
  })

  it('cada canto explica uma palavra', () => {
    const problems = LYRICS.flatMap((lyrics) => [...copyProblems(lyrics.palavra.latim, { min: 2, max: 30 }), ...copyProblems(lyrics.palavra.sentido, { min: 20, max: 190 }), ...(lyrics.nota ? copyProblems(lyrics.nota, { min: 10, max: 220 }) : [])])
    expect(problems).toEqual([])
  })
})
