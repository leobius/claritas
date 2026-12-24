import { describe, expect, it } from 'vitest'
import { rosaryWalk } from '../content/learn/rosaryWalk'
import { ROSARY_MYSTERIES } from '../prayers'
import { clipTexts } from './clipTexts'
import { rosaryScript, type Line } from './script'
import { VOICE_CLIPS } from './voiceClips'

const line = (passo: number, texto: string, clipe?: string): Line => ({ passo, tipo: 'oracao', parte: 'juntos', texto, clipe })

describe('texto de cada gravação', () => {
  it('junta as frases seguidas do mesmo trecho e não repete quando a oração volta', () => {
    const linhas = [line(0, 'Ave Maria,', 'ave'), line(0, 'cheia de graça.', 'ave'), line(1, 'Um instante.'), line(2, 'Ave Maria,', 'ave'), line(2, 'cheia de graça.', 'ave'), line(2, 'Glória ao Pai.', 'gloria')]
    expect(clipTexts(linhas)).toEqual({ ave: ['Ave Maria,', 'cheia de graça.'], gloria: ['Glória ao Pai.'] })
  })

  it('a mesma oração em dois passos seguidos não vira um trecho dobrado', () => {
    expect(clipTexts([line(0, 'Ave Maria.', 'ave'), line(1, 'Ave Maria.', 'ave')])).toEqual({ ave: ['Ave Maria.'] })
  })

  it('o que foi gravado é palavra por palavra o que está na tela', async () => {
    const texts = ROSARY_MYSTERIES.reduce<Readonly<Record<string, readonly string[]>>>((all, set) => ({ ...all, ...clipTexts(rosaryScript(rosaryWalk(set), set).linhas) }), {})
    expect(Object.keys(texts).toSorted()).toEqual(Object.keys(VOICE_CLIPS).toSorted())
    Object.entries(texts).forEach(([clipe, frases]) => expect(frases, clipe).toHaveLength(VOICE_CLIPS[clipe].marcas.length))
    await expect(`${JSON.stringify(texts, null, 1)}\n`).toMatchFileSnapshot('recordedTexts.json')
  })
})
