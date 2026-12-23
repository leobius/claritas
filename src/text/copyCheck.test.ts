import { describe, expect, it } from 'vitest'
import { copyLength, copyProblems } from './copyCheck'

describe('conferência de texto', () => {
  it('aceita um texto simples dentro do tamanho', () => {
    expect(copyProblems('A Missa começa no Domingo, às 18h.', { max: 60 })).toEqual([])
  })

  it('conta letras com acento como uma só', () => {
    expect(copyLength('oração')).toBe(6)
  })

  it('aponta texto fora do tamanho, com Igreja minúscula, travessão, reticências e emoji', () => {
    expect(copyProblems('ok', { min: 5, max: 60 })).toHaveLength(1)
    expect(copyProblems('Entre na igreja.', { max: 60 })[0]).toContain('minúscula')
    expect(copyProblems('Entre — sem medo.', { max: 60 })[0]).toContain('travessão')
    expect(copyProblems('Entre...', { max: 60 })[0]).toContain('reticências')
    expect(copyProblems('Entre 🙏', { max: 60 })[0]).toContain('emoji')
  })

  it('aponta chavão e palavra que só quem é da casa conhece', () => {
    expect(copyProblems('Uma jornada de fé.', { max: 60 })[0]).toContain('chavão')
    expect(copyProblems('Pergunte na sacristia.', { max: 60 })[0]).toContain('explicação')
  })
})
