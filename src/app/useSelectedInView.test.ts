import { describe, expect, it } from 'vitest'
import { centeredScroll } from './useSelectedInView'

describe('opção escolhida à vista', () => {
  it('traz para o meio da fileira a opção que ficou fora da tela', () => {
    expect(centeredScroll(300, 400, 100)).toBe(300)
  })

  it('não rola quando a opção é a primeira', () => {
    expect(centeredScroll(300, 0, 100)).toBe(0)
  })
})
