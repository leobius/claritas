import { describe, expect, it } from 'vitest'
import type { ArtImage } from './images'
import { creditToCarry } from './artCredit'

const PAINTING: ArtImage = {
  arquivo: '/imagens/exemplo.jpg',
  titulo: 'Santa Apolônia',
  autor: 'Sassoferrato',
  data: 'século XVII',
  fonte: 'https://commons.wikimedia.org/wiki/File:Exemplo.jpg',
  licenca: 'CC BY-SA 3.0, foto de Rvalette',
}

describe('crédito que acompanha a pintura compartilhada', () => {
  it('leva obra, artista e licença quando a licença pede', () => {
    expect(creditToCarry(PAINTING)).toBe('Santa Apolônia, Sassoferrato. CC BY-SA 3.0, foto de Rvalette. Recortada.')
  })

  it('fica sem crédito quando a obra é livre', () => {
    expect(creditToCarry({ ...PAINTING, licenca: 'Domínio público' })).toBeUndefined()
    expect(creditToCarry({ ...PAINTING, licenca: 'CC0, foto de alguém' })).toBeUndefined()
    expect(creditToCarry(undefined)).toBeUndefined()
  })
})
