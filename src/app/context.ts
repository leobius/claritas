import { createContext, useContext } from 'react'
import type { LiturgicalDay } from '../liturgy/types'
import type { Page, Tab, TabView } from '../navigation/routes'
import type { BibleStop } from '../storage/bibleStop'
import type { MetSaint } from '../storage/encounters'
import type { Intention } from '../storage/intentions'
import type { Journey } from '../storage/journey'
import type { Parish } from '../storage/parish'
import type { Preferences } from '../storage/preferences'
import type { Routine } from '../storage/routine'
import type { Appointment } from '../storage/appointments'
import type { LivingRosary } from '../storage/livingRosary'
import type { ReadingStops } from '../storage/readingStops'
import type { RosaryStop, WayStop } from '../storage/rosaryStop'
import type { Memories } from '../storage/memories'
import type { NoteBook } from '../storage/notes'
import type { NovenaProgress } from '../storage/novenas'
import type { SavedItem, SavedType } from '../storage/saved'

export interface AppApi {
  readonly todayKey: string
  readonly open: (page: Page) => void
  readonly replace: (page: Page) => void
  readonly back: () => void
  readonly selectTab: (tab: Tab, view?: TabView) => void
  readonly openMenu: () => void
  readonly openDay: (day: LiturgicalDay) => void
  readonly met: readonly MetSaint[]
  readonly meet: (saintId: string) => void
  readonly people: readonly Intention[]
  readonly updatePeople: (update: (items: readonly Intention[]) => readonly Intention[]) => void
  readonly parish: Parish
  readonly updateParish: (update: (parish: Parish) => Parish) => void
  readonly routine: Routine
  readonly updateRoutine: (update: (routine: Routine) => Routine) => void
  readonly saved: readonly SavedItem[]
  readonly toggleSaved: (type: SavedType, id: string) => void
  readonly prefs: Preferences
  readonly updatePrefs: (update: (prefs: Preferences) => Preferences) => void
  readonly showOnboarding: () => void
  readonly replayTours: () => void
  readonly novenas: readonly NovenaProgress[]
  readonly startNovena: (prayerId: string, startDate?: string) => void
  readonly markNovenaPrayed: (prayerId: string, on?: string) => void
  readonly stopNovena: (prayerId: string) => void
  readonly livingRosary: LivingRosary | null
  readonly updateLivingRosary: (update: (group: LivingRosary | null) => LivingRosary | null) => void
  readonly journey: Journey
  readonly updateJourney: (update: (journey: Journey) => Journey) => void
  readonly appointments: readonly Appointment[]
  readonly rosaryStop: RosaryStop | null
  readonly updateRosaryStop: (update: (stop: RosaryStop | null) => RosaryStop | null) => void
  readonly wayStop: WayStop | null
  readonly updateWayStop: (update: (stop: WayStop | null) => WayStop | null) => void
  readonly readingStops: ReadingStops
  readonly updateReadingStops: (update: (stops: ReadingStops) => ReadingStops) => void
  readonly bibleStop: BibleStop | null
  readonly updateBibleStop: (update: (stop: BibleStop | null) => BibleStop | null) => void
  readonly catechismStop: number | null
  readonly updateCatechismStop: (update: (stop: number | null) => number | null) => void
  readonly memories: Memories
  readonly updateMemories: (update: (memories: Memories) => Memories) => void
  readonly notes: NoteBook
  readonly updateNotes: (update: (book: NoteBook) => NoteBook) => void
  readonly notesFailed: boolean
  readonly updateAppointments: (update: (items: readonly Appointment[]) => readonly Appointment[]) => void
}

export const AppContext = createContext<AppApi | null>(null)

export function useApp(): AppApi {
  const api = useContext(AppContext)
  if (!api) throw new Error('AppContext ausente')
  return api
}
