import { describe, expect, it } from 'vitest'
import { clipTexts } from './clipTexts'
import type { Line } from './script'

const line = (passo: number, texto: string, clipe?: string): Line => ({ passo, tipo: 'oracao', parte: 'juntos', texto, clipe })

describe('texto de cada gravação', () => {
  it('junta as frases seguidas do mesmo trecho e não repete quando a oração volta', () => {
    const linhas = [line(0, 'Ave Maria,', 'ave'), line(0, 'cheia de graça.', 'ave'), line(1, 'Um instante.'), line(2, 'Ave Maria,', 'ave'), line(2, 'cheia de graça.', 'ave'), line(2, 'Glória ao Pai.', 'gloria')]
    expect(clipTexts(linhas)).toEqual({ ave: ['Ave Maria,', 'cheia de graça.'], gloria: ['Glória ao Pai.'] })
  })

  it('a mesma oração em dois passos seguidos não vira um trecho dobrado', () => {
    expect(clipTexts([line(0, 'Ave Maria.', 'ave'), line(1, 'Ave Maria.', 'ave')])).toEqual({ ave: ['Ave Maria.'] })
  })
})
