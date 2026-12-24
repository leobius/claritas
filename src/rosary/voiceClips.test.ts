import { describe, expect, it } from 'vitest'
import { rosaryWalk } from '../content/learn/rosaryWalk'
import { ROSARY_MYSTERIES } from '../prayers'
import { clipOf } from './clipOf'
import { rosaryScript, scriptMinutes, type Line } from './script'
import { VOICE_CLIPS } from './voiceClips'
import { voicedMinutes } from './voiceMinutes'

const FILES = new Set(Object.keys(import.meta.glob('/public/voz/**/*.ogg')).map((path) => path.replace('/public', '')))
const SCRIPTS = ROSARY_MYSTERIES.map((set) => rosaryScript(rosaryWalk(set), set))

function spokenRuns(linhas: readonly Line[]): readonly (readonly [string, number])[] {
  return linhas.reduce<readonly (readonly [string, number])[]>((runs, { clipe, passo }, index) => {
    if (!clipe) return runs
    const before = linhas[index - 1]
    const last = runs.at(-1)
    if (last && before?.clipe === clipe && before.passo === passo) return [...runs.slice(0, -1), [clipe, last[1] + 1]]
    return [...runs, [clipe, 1]]
  }, [])
}

describe('voz do terço', () => {
  it('todo trecho falado tem gravação, com uma marca para cada frase da tela', () => {
    SCRIPTS.flatMap(({ linhas }) => spokenRuns(linhas)).forEach(([clipe, frases]) => {
      expect(VOICE_CLIPS[clipe], clipe).toBeDefined()
      expect(VOICE_CLIPS[clipe].marcas, clipe).toHaveLength(frases)
    })
  })

  it('as marcas andam para a frente e cabem na gravação', () => {
    Object.entries(VOICE_CLIPS).forEach(([clipe, { arquivo, marcas, dura }]) => {
      expect(FILES.has(arquivo), arquivo).toBe(true)
      expect(marcas[0], clipe).toBe(0)
      expect(marcas.every((mark, index) => index === 0 || mark > marcas[index - 1]), clipe).toBe(true)
      expect(marcas.at(-1), clipe).toBeLessThan(dura)
    })
    expect(FILES.size).toBe(Object.keys(VOICE_CLIPS).length)
  })

  it('o tempo mostrado acompanha a voz escolhida', () => {
    SCRIPTS.forEach((script) => {
      expect(voicedMinutes(script, 'normal', 'sem', clipOf)).toBe(scriptMinutes(script, 'normal'))
      ;(['junto', 'puxa'] as const).forEach((voice) => {
        expect(voicedMinutes(script, 'normal', voice, clipOf)).toBeGreaterThan(14)
        expect(voicedMinutes(script, 'normal', voice, clipOf)).toBeLessThan(32)
      })
    })
  })
})
