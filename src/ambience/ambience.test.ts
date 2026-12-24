import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CHANTS } from '../chants/catalog'
import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import { MASS_PARTS } from '../missal'
import { AMBIENCE_VOLUME, createAmbience, FADE_MS, ROOM_VOLUME, UNDER_VOICE, type AmbienceAudio } from './engine'
import { nextSound, ROOM_FILE, ROOM_PLAN, SOUND_LABEL } from './sound'
import { colorPlan, dayPlan, massPlan, rosaryPlan } from './plans'

const day = (key: string) => liturgicalDay(fromIsoKey(key))
const known = new Set(CHANTS.map((chant) => chant.slug))

function fakeAudio() {
  let ended = () => {}
  const audio = { src: '', volume: 1, sounding: false }
  const element: AmbienceAudio = Object.assign(audio, {
    play: async () => void (audio.sounding = true),
    pause: () => void (audio.sounding = false),
    addEventListener: (_type: 'ended', listener: () => void) => void (ended = listener),
  })
  return { audio, element, end: () => ended() }
}

describe('o que toca em cada cena', () => {
  it('o fundo é do tempo litúrgico', () => {
    expect(dayPlan(day('2026-12-23')).fundo).toEqual(expect.arrayContaining(['rorate-caeli', 'veni-veni-emmanuel']))
    expect(dayPlan(day('2027-01-12')).fundo).not.toContain('rorate-caeli')
  })

  it('no terço tocam cantos de Nossa Senhora, com o Regina Caeli na Páscoa', () => {
    expect(rosaryPlan(day('2027-04-05')).fundo[0]).toBe('regina-caeli')
    expect(rosaryPlan(day('2027-01-12')).fundo).toContain('salve-regina')
  })

  it('na Missa o Kyrie e o Glória tocam na sua hora, e a consagração fica em silêncio', () => {
    const plan = (id: string) => massPlan(id, day('2027-01-12'))
    expect(plan('kyrie').agora).toBe('kyrie-orbis-factor')
    expect(plan('gloria').agora).toBe('gloria-v')
    expect(plan('consagracao').silencio).toBe(true)
    expect(plan('homilia')).toEqual({ fundo: dayPlan(day('2027-01-12')).fundo })
  })

  it('só pede cantos que existem, em partes que existem', () => {
    const parts = MASS_PARTS.map((part) => part.id)
    ;['kyrie', 'gloria', 'comunhao', 'acao-de-gracas', 'oracao-eucaristica', 'consagracao', 'doxologia'].forEach((id) => expect(parts).toContain(id))
    const plans = [...parts.map((id) => massPlan(id, day('2026-12-23'))), ...(['verde', 'roxo', 'rosa', 'branco', 'vermelho', 'preto'] as const).map((color) => colorPlan(color, day('2027-04-05'))), rosaryPlan(day('2026-12-23')), rosaryPlan(day('2027-04-05'))]
    plans.forEach((plan) => [...plan.fundo, ...(plan.agora ? [plan.agora] : [])].forEach((slug) => expect(known).toContain(slug)))
  })
})

describe('som ao fundo', () => {
  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => void vi.useRealTimers())
  const setup = () => {
    const { audio, element, end } = fakeAudio()
    return { audio, end, engine: createAmbience(() => element, (slug) => slug) }
  }
  const settle = () => vi.advanceTimersByTime(FADE_MS * 3)

  it('fica calado até a pessoa ligar, e entra baixo, aos poucos', () => {
    const { audio, engine } = setup()
    engine.setPlan({ fundo: ['a', 'b'] })
    settle()
    expect(audio.sounding).toBe(false)
    engine.setEnabled(true)
    expect(audio).toMatchObject({ sounding: true, src: 'a', volume: 0 })
    settle()
    expect(audio.volume).toBeCloseTo(AMBIENCE_VOLUME)
  })

  it('abaixa debaixo da voz e volta quando ela se cala', () => {
    const { audio, engine } = setup()
    engine.setPlan({ fundo: ['a', 'b'] })
    engine.setEnabled(true)
    settle()
    engine.setLevel(UNDER_VOICE.canto)
    settle()
    expect(audio.volume).toBeCloseTo(UNDER_VOICE.canto)
    engine.setLevel(AMBIENCE_VOLUME)
    settle()
    expect(audio.volume).toBeCloseTo(AMBIENCE_VOLUME)
  })

  it('mudar o volume com o som desligado não liga nada', () => {
    const { audio, engine } = setup()
    engine.setPlan({ fundo: ['a', 'b'] })
    engine.setLevel(UNDER_VOICE.canto)
    settle()
    expect(audio.sounding).toBe(false)
  })

  it('o silêncio da Igreja recomeça sozinho e toca no próprio volume', () => {
    const { audio, element, end } = fakeAudio()
    const room = createAmbience(() => element, () => ROOM_FILE, ROOM_VOLUME)
    room.setPlan(ROOM_PLAN)
    room.setEnabled(true)
    settle()
    expect(audio).toMatchObject({ src: ROOM_FILE, sounding: true })
    expect(audio.volume).toBeCloseTo(ROOM_VOLUME)
    audio.sounding = false
    end()
    settle()
    expect(audio.sounding).toBe(true)
  })

  it('o botão passa do silêncio do celular às velas, das velas ao canto, e volta', () => {
    expect(nextSound('mudo')).toBe('velas')
    expect(nextSound('velas')).toBe('canto')
    expect(nextSound('canto')).toBe('mudo')
    expect(new Set(Object.values(SOUND_LABEL)).size).toBe(3)
  })

  it('silenciar apaga o som', () => {
    const { audio, engine } = setup()
    engine.setPlan({ fundo: ['a'] })
    engine.setEnabled(true)
    settle()
    engine.setEnabled(false)
    settle()
    expect(audio.sounding).toBe(false)
  })

  it('troca de canto na hora certa e volta ao fundo quando ele termina', () => {
    const { audio, end, engine } = setup()
    engine.setPlan({ fundo: ['a', 'b'] })
    engine.setEnabled(true)
    settle()
    engine.setPlan({ fundo: ['a', 'b'], agora: 'kyrie' })
    settle()
    expect(audio).toMatchObject({ src: 'kyrie', sounding: true })
    engine.setPlan({ fundo: ['a', 'b'] })
    settle()
    expect(audio.src).toBe('kyrie')
    end()
    settle()
    expect(audio.src).toBe('a')
    end()
    settle()
    expect(audio.src).toBe('b')
  })

  it('cala no silêncio da Missa e volta depois', () => {
    const { audio, engine } = setup()
    engine.setPlan({ fundo: ['a'] })
    engine.setEnabled(true)
    settle()
    engine.setPlan({ fundo: ['a'], silencio: true })
    settle()
    expect(audio.sounding).toBe(false)
    engine.setPlan({ fundo: ['a'] })
    settle()
    expect(audio.sounding).toBe(true)
  })

  it('se o canto termina enquanto o app sai da tela, o próximo não começa', () => {
    const { audio, end, engine } = setup()
    engine.setPlan({ fundo: ['a', 'b'] })
    engine.setEnabled(true)
    settle()
    engine.setHidden(true)
    audio.sounding = false
    end()
    settle()
    expect(audio.sounding).toBe(false)
    engine.setHidden(false)
    settle()
    expect(audio.sounding).toBe(true)
  })

  it('se o celular recusa o som, não fica tentando sem parar', async () => {
    const { element } = fakeAudio()
    const play = vi.fn(async () => Promise.reject(new Error('recusado')))
    const engine = createAmbience(() => ({ ...element, play }), (slug) => slug)
    engine.setPlan({ fundo: ['a'] })
    engine.setEnabled(true)
    await vi.advanceTimersByTimeAsync(FADE_MS * 5)
    expect(play).toHaveBeenCalledTimes(1)
    engine.setHidden(true)
    engine.setHidden(false)
    expect(play).toHaveBeenCalledTimes(2)
  })

  it('cala quando a pessoa sai da cena ou do app, e lembra que estava ligado', () => {
    const { audio, engine } = setup()
    engine.setPlan({ fundo: ['a'] })
    engine.setEnabled(true)
    settle()
    engine.setHidden(true)
    settle()
    expect(audio.sounding).toBe(false)
    engine.setHidden(false)
    engine.setPlan(null)
    settle()
    expect(audio.sounding).toBe(false)
    engine.setPlan({ fundo: ['c'] })
    settle()
    expect(audio).toMatchObject({ sounding: true, src: 'c' })
  })
})
