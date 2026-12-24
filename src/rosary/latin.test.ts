import { describe, expect, it } from 'vitest'
import { rosaryWalk } from '../content/learn/rosaryWalk'
import { prayerById, ROSARY_MYSTERIES } from '../prayers'
import { clipOf } from './clipOf'
import { WORDINGS } from './latin'
import { rosaryScript, splitHolyName, type Line } from './script'
import { VOICE_CLIPS } from './voiceClips'
import { voicedMinutes } from './voiceMinutes'

const [JOYFUL] = ROSARY_MYSTERIES
const IN_LATIN = ROSARY_MYSTERIES.map((set) => rosaryScript(rosaryWalk(set), set, undefined, WORDINGS.latim))
const linesAt = (passo: number, { linhas } = IN_LATIN[0]) => linhas.filter((line) => line.passo === passo)
const stepOf = (prayerId: string) => rosaryWalk(JOYFUL).findIndex((step) => step.prayerId === prayerId)
const withoutRepeats = (pieces: readonly (string | undefined)[]) => pieces.filter((piece, index) => piece !== pieces[index - 1])

describe('terço em latim', () => {
  it('tem os mesmos passos do terço em português, para continuar de onde parou em qualquer língua', () => {
    ROSARY_MYSTERIES.forEach((set, index) => {
      const steps = ({ linhas }: { readonly linhas: readonly Line[] }) => [...new Set(linhas.map(({ passo }) => passo))]
      expect(steps(IN_LATIN[index])).toEqual(steps(rosaryScript(rosaryWalk(set), set)))
    })
  })

  it('reza em latim, dividido entre quem puxa e quem responde', () => {
    const hail = linesAt(9)
    expect(hail.map(({ texto }) => texto).join(' ')).toBe(prayerById('ave-maria')?.latim?.join(' '))
    expect(hail.map(({ parte }) => parte)).toEqual(['puxa', 'puxa', 'puxa', 'puxa', 'responde', 'responde', 'responde'])
    expect(hail.every(({ lingua }) => lingua === 'la')).toBe(true)
    expect(splitHolyName(hail[3].texto)).toEqual(['et benedictus fructus ventris tui, ', 'Iesus.'])
  })

  it.each(['sinal-da-cruz', 'credo-apostolos', 'pai-nosso', 'ave-maria', 'gloria-ao-pai', 'oracao-de-fatima', 'salve-rainha'])('%s: a legenda é a oração em português, inteira e na ordem', (id) => {
    const lines = linesAt(stepOf(id))
    const texts = prayerById(id)?.texto ?? []
    expect(lines.every(({ sentido }) => sentido)).toBe(true)
    expect(withoutRepeats(lines.map(({ sentido }) => sentido)).join(' ')).toBe(id === 'sinal-da-cruz' ? texts[0] : texts.join(' '))
  })

  it('anuncia o mistério em latim e medita em português', () => {
    const mystery = linesAt(7)
    expect(mystery.slice(0, 2).map(({ tipo, texto, sentido }) => [tipo, texto, sentido])).toEqual([
      ['anuncio', 'Primum mysterium gaudiosum', 'Primeiro mistério gozoso'],
      ['titulo', 'Annuntiatio', 'A Anunciação do anjo a Nossa Senhora'],
    ])
    const meditation = mystery.filter(({ tipo }) => tipo === 'meditacao')
    expect(meditation.map(({ texto }) => texto).join(' ')).toBe(JOYFUL.misterios[0].meditacao)
    expect(meditation.every(({ lingua, sentido }) => !lingua && !sentido)).toBe(true)
    expect(mystery.at(-1)?.tipo).toBe('silencio')
  })

  it('o agradecimento, costume nosso que não tem latim, segue em português', () => {
    expect(linesAt(stepOf('agradecimento-do-terco')).every(({ lingua }) => lingua === undefined)).toBe(true)
  })

  it('as Ave-Marias seguidas não são a mesma gravação', () => {
    const clips = [9, 10, 11].map((passo) => linesAt(passo)[0].clipe)
    expect(new Set(clips).size).toBe(3)
  })

  it('todo trecho falado tem gravação, com uma marca para cada frase', () => {
    const lines = IN_LATIN.flatMap(({ linhas }) => linhas)
    const clips = new Set(lines.flatMap(({ clipe }) => clipe ?? []))
    clips.forEach((clipe) => {
      const passo = lines.find((line) => line.clipe === clipe)?.passo
      const { linhas } = IN_LATIN.find(({ linhas }) => linhas.some((line) => line.clipe === clipe)) ?? IN_LATIN[0]
      expect(clipOf(clipe)?.marcas, clipe).toHaveLength(linhas.filter((line) => line.clipe === clipe && line.passo === passo).length)
    })
  })

  it('a meditação sai da gravação do mistério, depois do anúncio em português', () => {
    const whole = VOICE_CLIPS['misterio-gozosos-1']
    expect(clipOf('misterio-gozosos-1-meditacao')).toEqual({ ...whole, marcas: whole.marcas.slice(2) })
    expect(clipOf('nao-existe-meditacao')).toBeUndefined()
  })

  it('leva quase o mesmo tempo do terço em português', () => {
    const [set] = ROSARY_MYSTERIES
    const portuguese = voicedMinutes(rosaryScript(rosaryWalk(set), set), 'normal', 'junto', clipOf)
    expect(Math.abs(voicedMinutes(IN_LATIN[0], 'normal', 'junto', clipOf) - portuguese)).toBeLessThan(5)
  })
})
