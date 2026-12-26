import { todayKey } from '../liturgy/dates'
import { addAppointment, loadAppointments, parseAppointments, persistAppointments } from './appointments'
import { bibleStopId, loadBibleStop, parseBibleStop, persistBibleStop } from './bibleStop'
import { loadCatechismStop, parseCatechismStop, persistCatechismStop } from './catechismStop'
import { loadLivingRosary, parseLivingRosary, persistLivingRosary, setDecadeHour } from './livingRosary'
import { loadMet, mergeMet, parseMet, persistMet } from './encounters'
import { loadMemories, mergeMemories, parseMemories, persistMemories } from './memories'
import { loadNotes, NOTE_FIELDS, parseNotes, persistNotes, type MassNote, type NoteBook } from './notes'
import { loadNovenas, parseNovenas, persistNovenas } from './novenas'
import { loadParish, mergeParish, parseParish, persistParish } from './parish'
import { DEFAULT_PREFERENCES, loadPreferences, parsePreferences, savePreferences, type Preferences } from './preferences'
import { loadRoutine, mergeRoutine, parseRoutine, persistRoutine } from './routine'
import { loadSaved, parseSaved, persistSaved } from './saved'
import { browserStore, isRecord, readDamaged, type DamagedTexts, type KeyValueStore } from './store'
import { writeAtOnce } from './writeAtOnce'

const APP_ID = 'claritas'
const VERSION = 1

const CARRIED_KEYS: ReadonlySet<string> = new Set([
  'caderno', 'salvos', 'encontros', 'novenas', 'paroquia', 'rotina', 'rosario-vivo', 'combinados', 'memorias', 'preferencias', 'biblia-parada', 'catecismo-parada',
])

function damagedToCarry(store: KeyValueStore | undefined): DamagedTexts {
  return Object.fromEntries(Object.entries(readDamaged(store)).filter(([key]) => CARRIED_KEYS.has(key)))
}

export type RestoreResult = { readonly ok: true; readonly notes: number } | { readonly ok: false; readonly reason: 'invalido' | 'versao-nova' | 'sem-espaco' }

export function backupFileName(now: Date = new Date()): string {
  return `claritas-copia-${todayKey(now)}.json`
}

function contentOf(store: KeyValueStore | undefined, now: Date) {
  const bibleStop = loadBibleStop(store)
  return {
    app: APP_ID,
    versao: VERSION,
    criadaEm: now.toISOString(),
    caderno: loadNotes(store),
    salvos: loadSaved(store),
    encontros: loadMet(store),
    novenas: loadNovenas(store),
    paroquia: loadParish(store),
    rotina: loadRoutine(store),
    rosarioVivo: loadLivingRosary(store),
    combinados: loadAppointments(store),
    memorias: loadMemories(store),
    preferencias: loadPreferences(store),
    biblia: bibleStop && bibleStopId(bibleStop),
    catecismo: loadCatechismStop(store),
  }
}

export function createBackup(store: KeyValueStore | undefined = browserStore(), now: Date = new Date()): string {
  const content = contentOf(store, now)
  const damaged = damagedToCarry(store)
  return JSON.stringify(Object.keys(damaged).length > 0 ? { ...content, danificado: damaged } : content, null, 2)
}

export function createCloudCopy(store: KeyValueStore | undefined = browserStore()): string {
  return JSON.stringify(contentOf(store, new Date()), null, 2)
}

export function damageStamp(store: KeyValueStore | undefined = browserStore()): string {
  return Object.entries(damagedToCarry(store)).map(([key, text]) => `${key}:${text.length}`).toSorted().join()
}

function mergeText(older: string, newer: string): string {
  if (newer.includes(older)) return newer
  return older.includes(newer) ? older : `${older}\n\n${newer}`
}

function mergeNote(a: MassNote, b: MassNote): MassNote {
  const [older, newer] = a.updatedAt <= b.updatedAt ? [a, b] : [b, a]
  const fields = Object.fromEntries(NOTE_FIELDS.map((field) => [field, mergeText(older[field], newer[field])]))
  return { ...newer, ...fields }
}

export function mergeNotes(current: NoteBook, incoming: NoteBook): NoteBook {
  const merged = Object.values(incoming).map((note): [string, MassNote] => [note.date, current[note.date] ? mergeNote(current[note.date], note) : note])
  return { ...current, ...Object.fromEntries(merged) }
}

function union(a: readonly string[], b: readonly string[]): readonly string[] {
  return [...new Set([...a, ...b])]
}

export function mergePreferences(current: Preferences, incoming: Preferences): Preferences {
  const keepsDefaultWidgets = JSON.stringify(current.widgets) === JSON.stringify(DEFAULT_PREFERENCES.widgets)
  return {
    homeLayout: DEFAULT_PREFERENCES.homeLayout,
    widgets: keepsDefaultWidgets ? incoming.widgets : current.widgets,
    devotionId: current.devotionId ?? incoming.devotionId,
    onboardingSeen: true,
    name: current.name || incoming.name,
    toursSeen: union(current.toursSeen, incoming.toursSeen),
    textSize: current.textSize === DEFAULT_PREFERENCES.textSize ? incoming.textSize : current.textSize,
    rosaryVoice: current.rosaryVoice === 'sem' ? incoming.rosaryVoice : current.rosaryVoice,
    rosaryPace: current.rosaryPace === 'normal' ? incoming.rosaryPace : current.rosaryPace,
    rosaryLanguage: current.rosaryLanguage === 'portugues' ? incoming.rosaryLanguage : current.rosaryLanguage,
    noticesSeen: union(current.noticesSeen, incoming.noticesSeen),
  }
}

function mergeById<T>(current: readonly T[], incoming: readonly T[], idOf: (item: T) => string): readonly T[] {
  const known = new Set(current.map(idOf))
  return [...current, ...incoming.filter((item) => !known.has(idOf(item)))]
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

export function restoreBackup(text: string, store: KeyValueStore | undefined = browserStore()): RestoreResult {
  const raw = parseJson(text)
  if (!isRecord(raw) || raw.app !== APP_ID || !isRecord(raw.caderno)) return { ok: false, reason: 'invalido' }
  if (typeof raw.versao === 'number' && raw.versao > VERSION) return { ok: false, reason: 'versao-nova' }
  const incoming = parseNotes(raw.caderno)
  const saved = mergeById(loadSaved(store), parseSaved(raw.salvos), (item) => `${item.type}:${item.id}`)
  const novenas = mergeById(loadNovenas(store), parseNovenas(raw.novenas), (item) => item.prayerId)
  const group = parseLivingRosary(raw.rosarioVivo)
  const incomingGroup = group && setDecadeHour(group, '')
  const isWritten = writeAtOnce(store, (draft) => {
    persistNotes(mergeNotes(loadNotes(store), incoming), draft)
    persistSaved(saved, draft)
    persistMet(mergeMet(loadMet(store), parseMet(raw.encontros)), draft)
    persistNovenas(novenas, draft)
    persistParish(mergeParish(loadParish(store), parseParish(raw.paroquia)), draft)
    persistLivingRosary(loadLivingRosary(store) ?? incomingGroup, draft)
    persistAppointments(parseAppointments(raw.combinados).reduce(addAppointment, loadAppointments(store)), draft)
    persistMemories(mergeMemories(loadMemories(store), parseMemories(raw.memorias)), draft)
    persistRoutine(mergeRoutine(loadRoutine(store), parseRoutine(raw.rotina)), draft)
    persistBibleStop(loadBibleStop(store) ?? parseBibleStop(raw.biblia), draft)
    persistCatechismStop(loadCatechismStop(store) ?? parseCatechismStop(raw.catecismo), draft)
    if (isRecord(raw.preferencias)) savePreferences(mergePreferences(loadPreferences(store), parsePreferences(raw.preferencias)), draft)
  })
  return isWritten ? { ok: true, notes: Object.keys(incoming).length } : { ok: false, reason: 'sem-espaco' }
}
