import { describe, expect, it } from 'vitest'
import { clipTexts } from '../rosary/clipTexts'
import { VOICE_CLIPS } from '../rosary/voiceClips'
import { everyClip, everyReading } from './everyClip'
import { voiceOf } from './speaker'

describe('gravações do app', () => {
  it('a voz de cada trecho sai do nome dele', () => {
    expect(['ave-maria-puxa-2', 'via-sacra-4', 'salmo-22-3', 'guiada-noite-2'].map(voiceOf)).toEqual(['ele', 'ele', 'ele', 'ele'])
    expect(['ave-maria-responde-2', 'via-sacra-estrofe-ela', 'salmo-22-4-ela', 'via-sacra-eu-vos-amo-ela-2'].map(voiceOf)).toEqual(['ela', 'ela', 'ela', 'ela'])
  })

  it('um trecho tem sempre o mesmo texto, onde quer que apareça', () => {
    const all = everyClip()
    everyReading().map(clipTexts).flatMap(Object.entries<readonly string[]>).forEach(([clipe, frases]) => expect(frases, clipe).toEqual(all[clipe]))
  })

  it('o que foi gravado é palavra por palavra o que está na tela', async () => {
    const texts = everyClip()
    expect(Object.keys(texts).toSorted()).toEqual(Object.keys(VOICE_CLIPS).toSorted())
    Object.entries(texts).forEach(([clipe, frases]) => expect(frases, clipe).toHaveLength(VOICE_CLIPS[clipe].marcas.length))
    await expect(`${JSON.stringify(texts, null, 1)}\n`).toMatchFileSnapshot('recordedTexts.json')
  })
})
