import { describe, expect, it } from 'vitest'
import { IMAGES } from './images'

const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/*.jpg')).map((path) => path.replace('/public', '')))

describe('pinturas', () => {
  it('toda pintura registrada existe em public/imagens', () => {
    const missing = Object.values(IMAGES).filter((art) => !FILES.has(art.arquivo))
    expect(missing.map((art) => art.arquivo)).toEqual([])
  })
})
