import { describe, expect, it } from 'vitest'
import { saintById, SAINTS } from './index'
import { minutesOf, RECORDED_STORIES, STORIES, storyTrack } from './storyAudio'

const FILES = Object.keys(import.meta.glob('/public/historias/*.ogg')).map((path) => path.replace('/public', ''))

describe('história do santo em voz', () => {
  it('cada gravação é de um santo do app, e cada arquivo é usado', () => {
    const tracks = SAINTS.flatMap((saint) => storyTrack(saint, '') ?? [])
    expect(RECORDED_STORIES.every((id) => saintById(id))).toBe(true)
    expect(tracks).toHaveLength(Object.keys(STORIES.noApp).length)
    expect(tracks.map(({ arquivo }) => arquivo).toSorted()).toEqual(FILES.toSorted())
  })

  it('santo sem gravação não oferece voz', () => {
    const silent = SAINTS.find(({ id }) => !RECORDED_STORIES.includes(id))
    expect(silent && storyTrack(silent)).toBeUndefined()
  })

  it('a gravação que está na internet só aparece quando há endereço, e a do app não muda', () => {
    const online = { noApp: STORIES.noApp, naInternet: { 'santa-luzia': 130, 'santo-estevao': 1 } }
    const lucy = saintById('santa-luzia')!
    expect(storyTrack(lucy, '', online)).toBeUndefined()
    expect(storyTrack(lucy, 'https://audio.test', online)).toMatchObject({ arquivo: '/historias/santa-luzia.ogg', duracao: 130, naInternet: true })
    expect(storyTrack(saintById('santo-estevao')!, 'https://audio.test', online)).toMatchObject({ duracao: 147, naInternet: false })
  })

  it('diz o tempo em minutos', () => {
    const track = storyTrack(saintById('santo-estevao')!)!
    expect(minutesOf(track)).toBe('2 min')
    expect(minutesOf({ ...track, duracao: 20 })).toBe('1 min')
  })

  it('o que foi gravado é a história que está na tela', async () => {
    const stories = Object.fromEntries(RECORDED_STORIES.map((id) => [id, saintById(id)?.historia]))
    await expect(`${JSON.stringify(stories, null, 1)}\n`).toMatchFileSnapshot('recordedStories.json')
  })
})
