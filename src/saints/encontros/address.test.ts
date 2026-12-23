import { describe, expect, it } from 'vitest'
import { metLine, prayInvite, quoteLabel, TIE_LABEL } from './address'

describe('como o app fala de cada santo', () => {
  it('concorda com quem é', () => {
    expect(prayInvite('ele')).toBe('Se quiser, reze com ele')
    expect(prayInvite('elas')).toBe('Se quiser, reze com elas')
    expect(prayInvite('festa')).toBe('Se quiser, reze')
    expect(quoteLabel('ela')).toBe('Palavras dela')
    expect(quoteLabel('festa')).toBe('Para guardar')
  })

  it('lembra o encontro numa frase, sem contar nada', () => {
    expect(metLine('elas', '22 de dezembro')).toBe('Você as conheceu em 22 de dezembro.')
    expect(metLine('festa', '1º de janeiro')).toBe('Você leu esta história em 1º de janeiro.')
  })

  it('diz a direção do laço', () => {
    expect(TIE_LABEL.ajudou).toBe('Quem ajudou')
    expect(TIE_LABEL.juntos).toBe('Caminharam juntos')
  })
})
