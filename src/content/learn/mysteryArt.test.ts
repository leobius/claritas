import { describe, expect, it } from 'vitest'
import { ROSARY_MYSTERIES } from '../../prayers'
import { largeMysteryArt, mysteryArt } from './mysteryArt'

const FILES = import.meta.glob('../../../public/imagens/misterios/*.webp', { query: '?url', import: 'default' })

describe('pinturas dos mistérios', () => {
  it('cada mistério tem a sua pintura, também em tamanho de tela cheia', () => {
    const large = Object.keys(FILES).map((path) => path.slice(path.lastIndexOf('/') + 1))
    ROSARY_MYSTERIES.forEach((set) =>
      set.misterios.forEach(({ titulo }, index) => {
        expect(mysteryArt(set.id, index), titulo).toBeDefined()
        const file = largeMysteryArt(set.id, index)?.arquivo ?? ''
        expect(large, titulo).toContain(file.slice(file.lastIndexOf('/') + 1))
      }),
    )
    expect(large).toHaveLength(20)
  })
})
