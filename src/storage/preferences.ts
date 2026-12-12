import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type WidgetId =
  | 'dia-liturgico'
  | 'canto-do-dia'
  | 'devocao'
  | 'rezar-hoje'
  | 'reflexao'
  | 'novenas'
  | 'oracao-do-dia'
  | 'proxima-festa'
  | 'santo-do-dia'

export const WIDGET_IDS: readonly WidgetId[] = [
  'dia-liturgico',
  'canto-do-dia',
  'devocao',
  'rezar-hoje',
  'reflexao',
  'novenas',
  'oracao-do-dia',
  'proxima-festa',
  'santo-do-dia',
]

const OFF_BY_DEFAULT: ReadonlySet<WidgetId> = new Set(['santo-do-dia'])

export interface WidgetSetting {
  readonly id: WidgetId
  readonly enabled: boolean
}

export interface Preferences {
  readonly widgets: readonly WidgetSetting[]
  readonly devotionId: string | null
  readonly onboardingSeen: boolean
  readonly name: string
  readonly toursSeen: readonly string[]
}

export const DEFAULT_PREFERENCES: Preferences = {
  widgets: WIDGET_IDS.map((id) => ({ id, enabled: !OFF_BY_DEFAULT.has(id) })),
  devotionId: null,
  onboardingSeen: false,
  name: '',
  toursSeen: [],
}

const KEY = 'preferencias'
const NAME_MAX = 40

export function cleanName(raw: unknown): string {
  return typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim().slice(0, NAME_MAX) : ''
}

function isWidgetId(value: unknown): value is WidgetId {
  return typeof value === 'string' && (WIDGET_IDS as readonly string[]).includes(value)
}

function parseWidgets(raw: unknown): readonly WidgetSetting[] {
  if (!Array.isArray(raw)) return DEFAULT_PREFERENCES.widgets
  const parsed = raw.flatMap((item): WidgetSetting[] =>
    isRecord(item) && isWidgetId(item.id) ? [{ id: item.id, enabled: item.enabled !== false }] : [],
  )
  const unique = parsed.filter((item, index) => parsed.findIndex((other) => other.id === item.id) === index)
  const missing = DEFAULT_PREFERENCES.widgets.filter((item) => !unique.some((other) => other.id === item.id))
  return [...unique, ...missing]
}

export function parsePreferences(raw: unknown): Preferences {
  if (!isRecord(raw)) return DEFAULT_PREFERENCES
  return {
    widgets: parseWidgets(raw.widgets),
    devotionId: typeof raw.devotionId === 'string' && raw.devotionId.length > 0 ? raw.devotionId : null,
    onboardingSeen: raw.onboardingSeen === true,
    name: cleanName(raw.name),
    toursSeen: Array.isArray(raw.toursSeen) ? [...new Set(raw.toursSeen.filter((id): id is string => typeof id === 'string'))] : [],
  }
}

export function markTourSeen(prefs: Preferences, id: string): Preferences {
  return prefs.toursSeen.includes(id) ? prefs : { ...prefs, toursSeen: [...prefs.toursSeen, id] }
}

export function resetTours(prefs: Preferences): Preferences {
  return { ...prefs, toursSeen: [] }
}

export function toggleWidget(prefs: Preferences, id: WidgetId): Preferences {
  return {
    ...prefs,
    widgets: prefs.widgets.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
  }
}

export function moveWidget(prefs: Preferences, id: WidgetId, delta: number): Preferences {
  const from = prefs.widgets.findIndex((item) => item.id === id)
  const to = from + delta
  if (from < 0 || to < 0 || to >= prefs.widgets.length) return prefs
  const without = prefs.widgets.filter((_, index) => index !== from)
  return { ...prefs, widgets: [...without.slice(0, to), prefs.widgets[from], ...without.slice(to)] }
}

export function setDevotion(prefs: Preferences, devotionId: string | null): Preferences {
  return { ...prefs, devotionId }
}

export function setOnboardingSeen(prefs: Preferences, onboardingSeen: boolean): Preferences {
  return { ...prefs, onboardingSeen }
}

export function setName(prefs: Preferences, name: string): Preferences {
  return { ...prefs, name: cleanName(name) }
}

export function enabledWidgets(prefs: Preferences): readonly WidgetId[] {
  return prefs.widgets.filter((item) => item.enabled).map((item) => item.id)
}

export function loadPreferences(store: KeyValueStore | undefined = browserStore()): Preferences {
  return parsePreferences(readJson(store, KEY))
}

export function savePreferences(prefs: Preferences, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, prefs)
}
