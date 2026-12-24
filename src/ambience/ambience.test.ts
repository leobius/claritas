import { describe, expect, it, vi } from 'vitest'
import { MASS_PARTS } from '../missal'
import { createAmbience, FADE_S, UNDER_VOICE, VOLUME, type Loop } from './engine'
import { massPlan, PRAYER_PLAN } from './plans'
import { nextSound, SOUND_LABEL } from './sound'

function setup() {
  const heard = { volume: 0, opened: 0, closed: 0 }
  const fades: number[] = []
  const openLoop = (): Loop => {
    heard.opened += 1
    return {
      fadeTo: (volume, seconds) => {
        heard.volume = volume
        fades.push(seconds)
      },
      close: () => {
        heard.volume = 0
        heard.closed += 1
      },
    }
  }
  return { heard, fades, engine: createAmbience(openLoop) }
}

describe('o que toca em cada cena', () => {
  it('na Oração Eucarística o som se cala, e só nela', () => {
    const silent = MASS_PARTS.filter(({ id }) => massPlan(id).silencio).map(({ id }) => id)
    expect(silent).toEqual(['oracao-eucaristica', 'consagracao', 'doxologia'])
    expect(PRAYER_PLAN.silencio).toBe(false)
  })

  it('o botão liga e desliga', () => {
    expect(nextSound('mudo')).toBe('orgao')
    expect(nextSound('orgao')).toBe('mudo')
    expect(new Set(Object.values(SOUND_LABEL)).size).toBe(2)
  })
})

describe('som ao fundo', () => {
  it('fica calado até a pessoa ligar, e entra baixo, aos poucos', () => {
    const { heard, fades, engine } = setup()
    engine.setPlan(PRAYER_PLAN)
    expect(heard.opened).toBe(0)
    engine.setEnabled(true)
    expect(heard).toMatchObject({ opened: 1, volume: VOLUME })
    expect(fades).toEqual([FADE_S])
  })

  it('ligado fora de uma cena, espera a próxima para tocar', () => {
    const { heard, engine } = setup()
    engine.setEnabled(true)
    expect(heard.opened).toBe(0)
    engine.setPlan(PRAYER_PLAN)
    expect(heard.volume).toBe(VOLUME)
  })

  it('passar de uma tela a outra não recomeça a música', () => {
    const { heard, engine } = setup()
    engine.setPlan(PRAYER_PLAN)
    engine.setEnabled(true)
    engine.setPlan(null)
    expect(heard.volume).toBe(0)
    engine.setPlan(massPlan('kyrie'))
    expect(heard).toEqual({ volume: VOLUME, opened: 1, closed: 0 })
  })

  it('cala no silêncio da Missa e volta depois, do ponto em que estava', () => {
    const { heard, engine } = setup()
    engine.setPlan(massPlan('santo'))
    engine.setEnabled(true)
    engine.setPlan(massPlan('consagracao'))
    expect(heard).toMatchObject({ volume: 0, closed: 0 })
    engine.setPlan(massPlan('comunhao'))
    expect(heard).toMatchObject({ volume: VOLUME, opened: 1 })
  })

  it('abaixa debaixo da voz e volta quando ela se cala, sem ligar nada sozinho', () => {
    const { heard, engine } = setup()
    engine.setPlan(PRAYER_PLAN)
    engine.setUnderVoice(true)
    expect(heard.opened).toBe(0)
    engine.setEnabled(true)
    expect(heard.volume).toBe(UNDER_VOICE)
    engine.setUnderVoice(false)
    expect(heard.volume).toBe(VOLUME)
  })

  it('cala quando o app sai da tela, e lembra que estava ligado', () => {
    const { heard, fades, engine } = setup()
    engine.setPlan(PRAYER_PLAN)
    engine.setEnabled(true)
    engine.setHidden(true)
    expect(heard.volume).toBe(0)
    expect(fades.at(-1)).toBe(0)
    engine.setHidden(false)
    expect(heard).toMatchObject({ volume: VOLUME, opened: 1 })
  })

  it('com a tela apagada no meio de um silêncio que ainda descia, corta na hora', () => {
    const { heard, fades, engine } = setup()
    engine.setPlan(PRAYER_PLAN)
    engine.setEnabled(true)
    engine.setPlan(massPlan('consagracao'))
    engine.setHidden(true)
    expect(heard.volume).toBe(0)
    expect(fades).toEqual([FADE_S, FADE_S, 0])
  })

  it('apagar a tela sem música aberta não abre nada', () => {
    const { heard, engine } = setup()
    engine.setEnabled(true)
    engine.setHidden(true)
    expect(heard.opened).toBe(0)
  })

  it('desligar solta a música da memória, e ligar de novo abre outra vez', () => {
    const { heard, engine } = setup()
    engine.setPlan(PRAYER_PLAN)
    engine.setEnabled(true)
    engine.setEnabled(false)
    expect(heard).toEqual({ volume: 0, opened: 1, closed: 1 })
    engine.setEnabled(true)
    expect(heard).toEqual({ volume: VOLUME, opened: 2, closed: 1 })
  })

  it('não repete a ordem quando nada mudou', () => {
    const fadeTo = vi.fn()
    const engine = createAmbience(() => ({ fadeTo, close: () => undefined }))
    engine.setPlan(PRAYER_PLAN)
    engine.setEnabled(true)
    engine.setPlan(massPlan('kyrie'))
    engine.setHidden(false)
    expect(fadeTo).toHaveBeenCalledTimes(1)
  })
})
