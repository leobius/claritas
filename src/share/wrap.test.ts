import { describe, expect, it } from 'vitest'
import { APP_INVITE, PLAY_STORE_URL } from './appLinks'
import { balanceText, keepReferences, wrapText } from './wrap'

const byChars = (line: string) => line.length

describe('quebra de linhas', () => {
  it('quebra no limite sem cortar palavras', () => {
    expect(wrapText('um dois três quatro', 8, byChars)).toEqual(['um dois', 'três', 'quatro'])
  })

  it('mantém palavra maior que o limite numa linha só', () => {
    expect(wrapText('extraordinariamente sim', 5, byChars)).toEqual(['extraordinariamente', 'sim'])
  })

  it('ignora espaços extras e texto vazio', () => {
    expect(wrapText('  a   b ', 10, byChars)).toEqual(['a b'])
    expect(wrapText('', 10, byChars)).toEqual([])
  })
})

describe('texto para compartilhar', () => {

  it('o convite termina com o link da Google Play', () => {
    expect(APP_INVITE).toContain(PLAY_STORE_URL)
    expect(APP_INVITE).toContain('App Store em breve')
  })
})

describe('balanceText', () => {
  const measure = (line: string) => line.length

  it('não deixa uma palavra sozinha na última linha', () => {
    expect(wrapText('aaaa bbbb cccc dddd ee', 19, measure)).toEqual(['aaaa bbbb cccc dddd', 'ee'])
    expect(balanceText('aaaa bbbb cccc dddd ee', 19, measure)).toEqual(['aaaa bbbb', 'cccc dddd ee'])
  })

  it('nunca usa mais linhas do que o texto precisa', () => {
    const text = 'Hoje a Igreja reza com quem espera o Natal, e a noite já vem chegando devagar.'
    expect(balanceText(text, 30, measure)).toHaveLength(wrapText(text, 30, measure).length)
  })
})

describe('keepReferences', () => {
  it('não separa o livro da Bíblia do capítulo', () => {
    expect(wrapText(keepReferences('ele manda que saia (Mc 1,21-28)'), 24, (line) => line.length)).toEqual(['ele manda que saia', '(Mc\u00a01,21-28)'])
  })
})
