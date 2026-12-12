import { describe, expect, it } from 'vitest'
import { APP_INVITE } from './appLinks'
import { shareMessage } from './shareMessage'

describe('shareMessage', () => {
  it('traz só o link da fonte e o convite, sem repetir o texto da imagem', () => {
    const text = shareMessage({ costumes: [{ texto: 'Texto longo do costume', fonte: 'Diretório, n. 102. https://www.vatican.va/doc.html' }] })
    expect(text).toBe(`Fonte: https://www.vatican.va/doc.html\n\n${APP_INVITE}`)
    expect(text).not.toContain('Texto longo')
  })

  it('usa a citação quando a fonte não tem endereço e não repete fontes', () => {
    const fonte = 'Câmara Cascudo, Dicionário do Folclore Brasileiro, p. 335'
    const text = shareMessage({ costumes: [{ texto: 'a', fonte }, { texto: 'b', fonte }, { texto: 'c', fonte: 'https://archive.org/x' }] })
    expect(text).toBe(`Fontes:\n${fonte}\nhttps://archive.org/x\n\n${APP_INVITE}`)
  })

  it('sem costumes, só o convite', () => {
    expect(shareMessage({ costumes: [] })).toBe(APP_INVITE)
  })
})
