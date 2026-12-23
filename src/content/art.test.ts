import { describe, expect, it } from 'vitest'
import { IMAGES } from './images'

const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/*.jpg')).map((path) => path.replace('/public', '')))

describe('pinturas', () => {
  it('toda pintura registrada existe em public/imagens', () => {
    const missing = Object.values(IMAGES).filter((art) => !FILES.has(art.arquivo))
    expect(missing.map((art) => art.arquivo)).toEqual([])
  })

  it('toda pintura tem licença livre e origem no Commons', () => {
    for (const { arquivo, licenca, fonte } of Object.values(IMAGES)) {
      expect(licenca, arquivo).toMatch(/^(Domínio público|CC0|CC BY(-SA)? \d\.\d)/)
      expect(fonte, arquivo).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
    }
  })

  it('quando a licença pede crédito, diz de quem é', () => {
    for (const { arquivo, licenca } of Object.values(IMAGES)) {
      if (licenca.startsWith('CC BY')) expect(licenca, arquivo).toMatch(/^CC BY(-SA)? \d\.\d, .{4,}/)
    }
  })
})
