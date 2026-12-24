import { describe, expect, it } from 'vitest'
import {
  DEFAULT_PREFERENCES,
  enabledWidgets,
  finishOpening,
  loadPreferences,
  markNoticeSeen,
  markTourSeen,
  moveWidget,
  parsePreferences,
  savePreferences,
  setDevotion,
  setName,
  setOnboardingSeen,
  setRosaryLanguage,
  setTextSize,
  toggleWidget,
  WIDGET_IDS,
} from './preferences'
import { memoryStore } from './store'

describe('preferências', () => {
  it('usa o padrão quando não há nada salvo ou o dado é inválido', () => {
    expect(parsePreferences(undefined)).toEqual(DEFAULT_PREFERENCES)
    expect(parsePreferences('texto')).toEqual(DEFAULT_PREFERENCES)
    expect(parsePreferences([1, 2])).toEqual(DEFAULT_PREFERENCES)
  })

  it('descarta widgets desconhecidos e repetidos e completa os que faltam', () => {
    const prefs = parsePreferences({
      homeLayout: DEFAULT_PREFERENCES.homeLayout,
      widgets: [{ id: 'proxima-festa', enabled: false }, { id: 'inventado' }, { id: 'proxima-festa' }, 'x'],
    })
    expect(prefs.widgets[0]).toEqual({ id: 'proxima-festa', enabled: false })
    expect(prefs.widgets.map((w) => w.id).toSorted()).toEqual([...WIDGET_IDS].toSorted())
  })

  it('a página Hoje nova começa limpa, mesmo para quem tinha todos os cartões ligados', () => {
    const old = parsePreferences({ name: 'Ana', widgets: WIDGET_IDS.map((id) => ({ id, enabled: true })) })
    expect(enabledWidgets(old)).toEqual([])
    expect(old.name).toBe('Ana')
    const chosen = toggleWidget(old, 'reflexao')
    expect(enabledWidgets(parsePreferences(JSON.parse(JSON.stringify(chosen))))).toEqual(['reflexao'])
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
  })

  it('liga e desliga um widget sem alterar o original', () => {
    const next = toggleWidget(DEFAULT_PREFERENCES, 'reflexao')
    expect(enabledWidgets(next)).toEqual(['reflexao'])
    expect(enabledWidgets(DEFAULT_PREFERENCES)).toEqual([])
    expect(enabledWidgets(toggleWidget(next, 'reflexao'))).toEqual([])
  })

  it('move widgets para cima e para baixo respeitando os limites', () => {
    const down = moveWidget(DEFAULT_PREFERENCES, 'dia-liturgico', 1)
    expect(down.widgets[1].id).toBe('dia-liturgico')
    expect(DEFAULT_PREFERENCES.widgets[0].id).toBe('dia-liturgico')
    expect(moveWidget(DEFAULT_PREFERENCES, 'dia-liturgico', -1)).toBe(DEFAULT_PREFERENCES)
    const last = WIDGET_IDS[WIDGET_IDS.length - 1]
    expect(moveWidget(DEFAULT_PREFERENCES, last, 1)).toBe(DEFAULT_PREFERENCES)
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
    const prefs = setDevotion(toggleWidget(DEFAULT_PREFERENCES, 'devocao'), 'natal')
    savePreferences(prefs, store)
    expect(loadPreferences(store)).toEqual(prefs)
  })
})
