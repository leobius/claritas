import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPlayer, LOADING_LIMIT_MS } from './engine'
import { audioBase, sourceOf } from './source'
import type { Track } from './types'

const CHANT: Track = { slug: 'canto', titulo: 'Canto', tema: '', arquivo: '/cantos/canto.ogg', interprete: '', duracao: 100 }
const STORY: Track = { ...CHANT, slug: 'historia', arquivo: '/historias/historia.ogg', falada: true }
const FAR: Track = { ...STORY, slug: 'longe', arquivo: '/historias/longe.ogg', naInternet: true }

class FakeAudio extends EventTarget {
  src = ''
  preload = ''
  currentTime = 0
  duration = Number.NaN
  paused = true
  readyState = 0
  error: unknown = null
  loads: string[] = []
  refusal: unknown = null

  play() {
    this.loads.push(`${this.src}@${this.currentTime}`)
    this.paused = false
    return this.refusal ? Promise.reject(this.refusal) : Promise.resolve()
  }

  pause() {
    if (this.paused) return
    this.paused = true
    this.dispatchEvent(new Event('pause'))
  }

  load() {
    this.currentTime = 0
  }

  removeAttribute() {
    this.src = ''
  }

  tell(...events: string[]) {
    events.forEach((name) => this.dispatchEvent(new Event(name)))
  }

  startsPlaying(duration: number) {
    this.duration = duration
    this.readyState = 4
    this.tell('durationchange', 'playing')
  }

  goesTo(seconds: number) {
    this.currentTime = seconds
    this.tell('timeupdate')
  }

  breaks() {
    this.error = { code: 2 }
    this.tell('error')
  }

  finishes() {
    this.goesTo(this.duration)
    this.paused = true
    this.tell('pause', 'ended')
  }
}

function setup(isOnline = true) {
  const audio = new FakeAudio()
  const player = createPlayer({ openAudio: () => audio as unknown as HTMLAudioElement, isOnline: () => isOnline, addressOf: (track) => sourceOf(track, 'https://audio.test') })
  return { audio, player }
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('tocar e pausar', () => {
  it('a duração do catálogo vale até a do arquivo chegar', () => {
    const { audio, player } = setup()
    player.play(CHANT)
    expect(player.clock()).toEqual({ place: 0, length: 100 })
    audio.startsPlaying(98.5)
    audio.goesTo(42.3)
    expect(player.clock()).toEqual({ place: 42.3, length: 98.5 })
  })

  it('pausa, continua do mesmo ponto e não carrega de novo', () => {
    const { audio, player } = setup()
    player.play(CHANT)
    audio.startsPlaying(100)
    audio.goesTo(30)
    player.toggle()
    expect(player.state().status).toBe('paused')
    player.toggle()
    expect(player.state().status).toBe('playing')
    expect(audio.loads).toEqual(['/cantos/canto.ogg@0', '/cantos/canto.ogg@30'])
  })

  it('volta e avança sem sair da gravação', () => {
    const { audio, player } = setup()
    player.play(STORY)
    audio.startsPlaying(100)
    audio.goesTo(25)
    player.skip(-10)
    expect(player.clock().place).toBe(15)
    player.skip(-30)
    expect(player.clock().place).toBe(0)
    player.seekTo(500)
    expect(player.clock().place).toBe(100)
  })
})

describe('o fim', () => {
  it('quando a história acaba, o tocador se fecha', () => {
    const { audio, player } = setup()
    player.play(STORY)
    audio.startsPlaying(100)
    audio.finishes()
    expect(player.state()).toEqual({ current: null, status: 'paused' })
  })

  it('quando o canto acaba, ele fica ali para ser tocado outra vez', () => {
    const { audio, player } = setup()
    player.play(CHANT)
    audio.startsPlaying(100)
    audio.finishes()
    expect(player.state()).toMatchObject({ current: CHANT, status: 'paused' })
  })
})

describe('quando falha', () => {
  it('tocar de novo carrega o arquivo outra vez, do ponto em que parou', () => {
    const { audio, player } = setup()
    player.play(STORY)
    audio.startsPlaying(100)
    audio.goesTo(40)
    audio.breaks()
    expect(player.state()).toMatchObject({ status: 'failed', failure: 'arquivo' })
    audio.src = 'velho'
    player.toggle()
    expect(player.state().status).toBe('playing')
    expect(audio.loads.at(-1)).toBe('/historias/historia.ogg@40')
  })

  it('a pausa que vem depois da falha não esconde o aviso', () => {
    const { audio, player } = setup()
    player.play(CHANT)
    audio.breaks()
    audio.tell('pause')
    expect(player.state().status).toBe('failed')
  })

  it('trocar de faixa antes de começar não é falha, mas arquivo recusado é', async () => {
    const { audio, player } = setup()
    audio.refusal = new DOMException('', 'AbortError')
    player.play(CHANT)
    await vi.runAllTimersAsync()
    expect(player.state().status).toBe('playing')
    audio.refusal = new DOMException('', 'NotSupportedError')
    player.play(STORY)
    await vi.runAllTimersAsync()
    expect(player.state()).toMatchObject({ current: STORY, status: 'failed' })
  })

  it('erro que chega depois de fechar não traz o tocador de volta', () => {
    const { audio, player } = setup()
    player.play(CHANT)
    player.stop()
    audio.breaks()
    expect(player.state().current).toBeNull()
  })
})

describe('faixa da internet', () => {
  it('usa o endereço configurado, e só se for https', () => {
    expect(audioBase('https://audio.test/claritas/')).toBe('https://audio.test/claritas')
    expect(audioBase('http://audio.test')).toBe('')
    expect(audioBase('audio')).toBe('')
    expect(audioBase(undefined)).toBe('')
    expect(sourceOf(FAR, 'https://audio.test')).toBe('https://audio.test/historias/longe.ogg')
    expect(sourceOf(STORY, 'https://audio.test')).toBe('/historias/historia.ogg')
  })

  it('mostra que está carregando até começar, e de novo se a rede engasgar', () => {
    const { audio, player } = setup()
    player.play(FAR)
    expect(player.state().status).toBe('loading')
    audio.startsPlaying(100)
    expect(player.state().status).toBe('playing')
    audio.tell('waiting')
    expect(player.state().status).toBe('loading')
    audio.tell('playing')
    expect(player.state().status).toBe('playing')
  })

  it('diz quando a falta é de internet', () => {
    const { audio, player } = setup(false)
    player.play(FAR)
    audio.breaks()
    expect(player.state()).toMatchObject({ status: 'failed', failure: 'sem-internet' })
  })

  it('não espera para sempre por uma rede que não responde', () => {
    const { audio, player } = setup()
    player.play(FAR)
    vi.advanceTimersByTime(LOADING_LIMIT_MS)
    expect(player.state()).toMatchObject({ status: 'failed', failure: 'sem-resposta' })
    expect(audio.paused).toBe(true)
    player.toggle()
    expect(player.state().status).toBe('loading')
  })

  it('pausar enquanto carrega cancela a espera', () => {
    const { player } = setup()
    player.play(FAR)
    player.toggle()
    vi.advanceTimersByTime(LOADING_LIMIT_MS)
    expect(player.state().status).toBe('paused')
  })
})
