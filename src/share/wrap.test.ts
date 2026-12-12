import { describe, expect, it } from 'vitest'
import { shareText, wrapText } from './wrap'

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
  it('junta título, partes não vazias e a assinatura', () => {
    expect(shareText('Título', ['a', '', 'b'])).toBe('Título\n\na\n\nb\n\nMissário')
  })
})
