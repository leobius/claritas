import { loadAppointments, persistAppointments } from '../storage/appointments'
import { loadBibleStop, persistBibleStop } from '../storage/bibleStop'
import { loadCatechismStop, persistCatechismStop } from '../storage/catechismStop'
import { loadMet, persistMet } from '../storage/encounters'
import { loadIntentions, persistIntentions } from '../storage/intentions'
import { loadJourney, persistJourney } from '../storage/journey'
import { loadLivingRosary, persistLivingRosary } from '../storage/livingRosary'
import { loadMemories, persistMemories } from '../storage/memories'
import { loadNotes, persistNotes } from '../storage/notes'
import { loadNovenas, persistNovenas } from '../storage/novenas'
import { loadParish, persistParish } from '../storage/parish'
import { loadPreferences, savePreferences } from '../storage/preferences'
import { loadReadingStops, persistReadingStops } from '../storage/readingStops'
import { loadRosaryStop, loadWayStop, persistRosaryStop, persistWayStop } from '../storage/rosaryStop'
import { loadRoutine, persistRoutine } from '../storage/routine'
import { loadSaved, persistSaved } from '../storage/saved'
import { usePersisted } from '../storage/usePersisted'

export function useAppData() {
  const [prefs, updatePrefs, prefsFailed] = usePersisted(loadPreferences, savePreferences)
  const [saved, updateSaved, savedFailed] = usePersisted(loadSaved, persistSaved)
  const [met, updateMet, metFailed] = usePersisted(loadMet, persistMet)
  const [people, updatePeople, peopleFailed] = usePersisted(loadIntentions, persistIntentions)
  const [parish, updateParish, parishFailed] = usePersisted(loadParish, persistParish)
  const [routine, updateRoutine, routineFailed] = usePersisted(loadRoutine, persistRoutine)
  const [novenas, updateNovenas, novenasFailed] = usePersisted(loadNovenas, persistNovenas)
  const [livingRosary, updateLivingRosary, rosaryFailed] = usePersisted(loadLivingRosary, persistLivingRosary)
  const [appointments, updateAppointments, appointmentsFailed] = usePersisted(loadAppointments, persistAppointments)
  const [journey, updateJourney, journeyFailed] = usePersisted(loadJourney, persistJourney)
  const [notes, updateNotes, notesFailed] = usePersisted(loadNotes, persistNotes)
  const [memories, updateMemories, memoriesFailed] = usePersisted(loadMemories, persistMemories)
  const [rosaryStop, updateRosaryStop, stopFailed] = usePersisted(loadRosaryStop, persistRosaryStop)
  const [wayStop, updateWayStop, wayFailed] = usePersisted(loadWayStop, persistWayStop)
  const [readingStops, updateReadingStops, readingFailed] = usePersisted(loadReadingStops, persistReadingStops)
  const [bibleStop, updateBibleStop, bibleFailed] = usePersisted(loadBibleStop, persistBibleStop)
  const [catechismStop, updateCatechismStop, catechismFailed] = usePersisted(loadCatechismStop, persistCatechismStop)
  const saveFailed = [prefsFailed, savedFailed, metFailed, peopleFailed, parishFailed, routineFailed, novenasFailed, rosaryFailed, appointmentsFailed, journeyFailed, memoriesFailed, stopFailed, wayFailed, readingFailed, bibleFailed, catechismFailed].some(Boolean)
  return {
    prefs, updatePrefs, saved, updateSaved, met, updateMet, people, updatePeople, parish, updateParish, routine, updateRoutine,
    novenas, updateNovenas, livingRosary, updateLivingRosary, appointments, updateAppointments, journey, updateJourney,
    notes, updateNotes, notesFailed, memories, updateMemories, rosaryStop, updateRosaryStop, wayStop, updateWayStop, readingStops, updateReadingStops, bibleStop, updateBibleStop, catechismStop, updateCatechismStop, saveFailed,
  }
}
