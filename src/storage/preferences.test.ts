import { describe, expect, it } from 'vitest'
import {
  DEFAULT_PREFERENCES,
  finishOpening,
  loadPreferences,
  markNoticeSeen,
  markTourSeen,
  parsePreferences,
  savePreferences,
  setDevotion,
  setName,
  setOnboardingSeen,
  setPrayerLanguage,
  setRosaryLanguage,
  setTextSize,
} from './preferences'
import { memoryStore } from './store'

describe('preferências', () => {
  it('usa o padrão quando não há nada salvo ou o dado é inválido', () => {
    expect(parsePreferences(undefined)).toEqual(DEFAULT_PREFERENCES)
    expect(parsePreferences('texto')).toEqual(DEFAULT_PREFERENCES)
    expect(parsePreferences([1, 2])).toEqual(DEFAULT_PREFERENCES)
  })

  it('esquece os cartões de Hoje que versões antigas guardavam', () => {
    const old = parsePreferences({ name: 'Ana', homeLayout: 2, widgets: [{ id: 'reflexao', enabled: true }] })
    expect(old).toEqual({ ...DEFAULT_PREFERENCES, name: 'Ana' })
  })

  it('valida devoção e apresentação vista', () => {
    expect(parsePreferences({ devotionId: 42, onboardingSeen: 'sim' })).toMatchObject({ devotionId: null, onboardingSeen: false })
    expect(parsePreferences({ devotionId: 'santa-luzia', onboardingSeen: true })).toMatchObject({
      devotionId: 'santa-luzia',
      onboardingSeen: true,
    })
  })

  it('guarda o tamanho da letra e volta ao normal se o valor for desconhecido', () => {
    const store = memoryStore()
    savePreferences(setTextSize(DEFAULT_PREFERENCES, 'maior'), store)
    expect(loadPreferences(store).textSize).toBe('maior')
    expect(parsePreferences({ textSize: 'gigante' }).textSize).toBe('normal')
  })

  it('guarda a língua do terço, e o português é o padrão', () => {
    const store = memoryStore()
    savePreferences(setRosaryLanguage(DEFAULT_PREFERENCES, 'latim'), store)
    expect(loadPreferences(store).rosaryLanguage).toBe('latim')
    expect(parsePreferences({ rosaryLanguage: 'grego' }).rosaryLanguage).toBe('portugues')
    expect(parsePreferences({ rosaryLanguage: 'latim' }).prayerLanguage).toBe('portugues')
    expect(parsePreferences(setPrayerLanguage(DEFAULT_PREFERENCES, 'latim'))).toMatchObject({ prayerLanguage: 'latim', rosaryLanguage: 'portugues' })
  })

  it('define devoção e apresentação', () => {
    const prefs = setOnboardingSeen(setDevotion(DEFAULT_PREFERENCES, 'santa-luzia'), true)
    expect(prefs).toMatchObject({ devotionId: 'santa-luzia', onboardingSeen: true })
    expect(DEFAULT_PREFERENCES.devotionId).toBeNull()
  })

  it('guarda o nome limpo e limitado', () => {
    expect(setName(DEFAULT_PREFERENCES, '  Ana   Maria ').name).toBe('Ana Maria')
    expect(setName(DEFAULT_PREFERENCES, 'x'.repeat(80)).name).toHaveLength(40)
    expect(parsePreferences({ name: 7 }).name).toBe('')
    expect(DEFAULT_PREFERENCES.name).toBe('')
  })

  it('lembra os avisos já vistos, sem repetir', () => {
    const seen = markNoticeSeen(DEFAULT_PREFERENCES, 'natal:2026:ceia')
    expect(seen.noticesSeen).toEqual(['natal:2026:ceia'])
    expect(markNoticeSeen(seen, 'natal:2026:ceia')).toBe(seen)
    expect(parsePreferences({ noticesSeen: ['a', 'a', 4] }).noticesSeen).toEqual(['a'])
    expect(parsePreferences({ noticesSeen: 'lixo' }).noticesSeen).toEqual([])
  })

  it('quem entra pela primeira vez não recebe guias nem aviso por cima da tela', () => {
    const entered = finishOpening(DEFAULT_PREFERENCES, 'natal:2026:ceia')
    expect(entered).toMatchObject({ onboardingSeen: true, toursSeen: [], noticesSeen: ['natal:2026:ceia'] })
    expect(finishOpening(markTourSeen(entered, 'hoje:2'))).toMatchObject({ toursSeen: ['hoje:2'], noticesSeen: ['natal:2026:ceia'] })
    expect(DEFAULT_PREFERENCES.onboardingSeen).toBe(false)
  })

  it('salva e carrega do armazenamento', () => {
    const store = memoryStore()
    const prefs = setDevotion(DEFAULT_PREFERENCES, 'natal')
    savePreferences(prefs, store)
    expect(loadPreferences(store)).toEqual(prefs)
  })
})
