import { ROSARY_LANGUAGES, type RosaryLanguage } from '../rosary/language'
import { VOICES, type VoiceMode } from '../rosary/reader'
import { PACES, type Pace } from '../rosary/script'
import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from './store'

export type TextSize = 'normal' | 'grande' | 'maior'

export const TEXT_SIZES: readonly TextSize[] = ['normal', 'grande', 'maior']

export interface Preferences {
  readonly devotionId: string | null
  readonly onboardingSeen: boolean
  readonly name: string
  readonly toursSeen: readonly string[]
  readonly textSize: TextSize
  readonly noticesSeen: readonly string[]
  readonly rosaryVoice: VoiceMode
  readonly rosaryPace: Pace
  readonly rosaryLanguage: RosaryLanguage
  readonly prayerLanguage: RosaryLanguage
}

export const DEFAULT_PREFERENCES: Preferences = {
  devotionId: null,
  onboardingSeen: false,
  name: '',
  toursSeen: [],
  textSize: 'normal',
  noticesSeen: [],
  rosaryVoice: 'sem',
  rosaryPace: 'normal',
  rosaryLanguage: 'portugues',
  prayerLanguage: 'portugues',
}

const KEY = 'preferencias'
export const NAME_MAX = 40

export function cleanName(raw: unknown): string {
  return typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim().slice(0, NAME_MAX) : ''
}

function uniqueStrings(raw: unknown): readonly string[] {
  return Array.isArray(raw) ? [...new Set(raw.filter((item): item is string => typeof item === 'string'))] : []
}

function languageOf(raw: unknown): RosaryLanguage {
  return ROSARY_LANGUAGES.find((language) => language === raw) ?? 'portugues'
}

export function parsePreferences(raw: unknown): Preferences {
  if (!isRecord(raw)) return DEFAULT_PREFERENCES
  return {
    devotionId: typeof raw.devotionId === 'string' && raw.devotionId.length > 0 ? raw.devotionId : null,
    onboardingSeen: raw.onboardingSeen === true,
    name: cleanName(raw.name),
    toursSeen: uniqueStrings(raw.toursSeen),
    noticesSeen: uniqueStrings(raw.noticesSeen),
    textSize: TEXT_SIZES.find((size) => size === raw.textSize) ?? 'normal',
    rosaryVoice: VOICES.find((voice) => voice === raw.rosaryVoice) ?? 'sem',
    rosaryPace: PACES.find((pace) => pace === raw.rosaryPace) ?? 'normal',
    rosaryLanguage: languageOf(raw.rosaryLanguage),
    prayerLanguage: languageOf(raw.prayerLanguage),
  }
}

export function markTourSeen(prefs: Preferences, id: string): Preferences {
  return prefs.toursSeen.includes(id) ? prefs : { ...prefs, toursSeen: [...prefs.toursSeen, id] }
}

export function markNoticeSeen(prefs: Preferences, key: string): Preferences {
  return prefs.noticesSeen.includes(key) ? prefs : { ...prefs, noticesSeen: [...prefs.noticesSeen, key] }
}

export function resetTours(prefs: Preferences): Preferences {
  return { ...prefs, toursSeen: [] }
}

export function setDevotion(prefs: Preferences, devotionId: string | null): Preferences {
  return { ...prefs, devotionId }
}

export function setOnboardingSeen(prefs: Preferences, onboardingSeen: boolean): Preferences {
  return { ...prefs, onboardingSeen }
}

export function finishOpening(prefs: Preferences, notice?: string): Preferences {
  const entered = setOnboardingSeen(prefs, true)
  return notice ? markNoticeSeen(entered, notice) : entered
}

export function setName(prefs: Preferences, name: string): Preferences {
  return { ...prefs, name: cleanName(name) }
}

export function setTextSize(prefs: Preferences, textSize: TextSize): Preferences {
  return { ...prefs, textSize }
}

export function setRosaryVoice(prefs: Preferences, rosaryVoice: VoiceMode): Preferences {
  return { ...prefs, rosaryVoice }
}

export function setRosaryLanguage(prefs: Preferences, rosaryLanguage: RosaryLanguage): Preferences {
  return { ...prefs, rosaryLanguage }
}

export function setPrayerLanguage(prefs: Preferences, prayerLanguage: RosaryLanguage): Preferences {
  return { ...prefs, prayerLanguage }
}

export function setRosaryPace(prefs: Preferences, rosaryPace: Pace): Preferences {
  return { ...prefs, rosaryPace }
}

export function loadPreferences(store: KeyValueStore | undefined = browserStore()): Preferences {
  return parsePreferences(readJson(store, KEY))
}

export function savePreferences(prefs: Preferences, store: KeyValueStore | undefined = browserStore()): boolean {
  return writeJson(store, KEY, prefs)
}
