import { describe, expect, it } from 'vitest'
import {
  DEFAULT_PREFERENCES,
  enabledWidgets,
  loadPreferences,
  moveWidget,
  parsePreferences,
  savePreferences,
  setDevotion,
  setName,
  setOnboardingSeen,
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
      widgets: [{ id: 'proxima-festa', enabled: false }, { id: 'inventado' }, { id: 'proxima-festa' }, 'x'],
    })
    expect(prefs.widgets[0]).toEqual({ id: 'proxima-festa', enabled: false })
    expect(prefs.widgets.map((w) => w.id).toSorted()).toEqual([...WIDGET_IDS].toSorted())
  })

  it('valida devoção e apresentação vista', () => {
    expect(parsePreferences({ devotionId: 42, onboardingSeen: 'sim' })).toMatchObject({ devotionId: null, onboardingSeen: false })
    expect(parsePreferences({ devotionId: 'santa-luzia', onboardingSeen: true })).toMatchObject({
      devotionId: 'santa-luzia',
      onboardingSeen: true,
    })
  })

  it('liga e desliga um widget sem alterar o original', () => {
    const next = toggleWidget(DEFAULT_PREFERENCES, 'tradicao')
    expect(enabledWidgets(next)).not.toContain('tradicao')
    expect(enabledWidgets(DEFAULT_PREFERENCES)).toContain('tradicao')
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

  it('salva e carrega do armazenamento', () => {
    const store = memoryStore()
    const prefs = setDevotion(toggleWidget(DEFAULT_PREFERENCES, 'devocao'), 'natal')
    savePreferences(prefs, store)
    expect(loadPreferences(store)).toEqual(prefs)
  })
})
