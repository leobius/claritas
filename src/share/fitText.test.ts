import { describe, expect, it } from 'vitest'
import { fitText } from './fitText'

const measure = (size: number) => (line: string) => line.length * size * 0.5

describe('texto que cabe na imagem', () => {
  it('usa a maior letra que cabe no número de linhas', () => {
    const short = fitText('Ele subiu na árvore.', { width: 900, sizes: [100, 80, 60], maxLines: 4, measure })
    expect(short.size).toBe(100)
    const long = fitText('Uma frase bem comprida que precisa de várias linhas para caber inteira aqui dentro da imagem', { width: 900, sizes: [100, 80, 60], maxLines: 4, measure })
    expect(long.size).toBe(60)
    expect(long.lines.length).toBeLessThanOrEqual(4)
  })

  it('fica com a menor letra quando nada cabe', () => {
    expect(fitText('a '.repeat(300), { width: 100, sizes: [40, 20], maxLines: 2, measure }).size).toBe(20)
  })
})
