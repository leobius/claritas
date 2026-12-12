import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { MASS_PARTS, weekContext } from '../../missal'
import { loadNotes, noteFor, pastNotes, persistNotes, updateNote } from '../../storage/notes'
import { usePersisted } from '../../storage/usePersisted'
import { PageHeader } from '../ui/PageHeader'
import { DayPicker } from './DayPicker'
import { DaySummary } from './DaySummary'
import { MassSteps } from './MassSteps'
import { Notebook } from './Notebook'
import { PastNotes } from './PastNotes'
import { WeekContextCard } from './WeekContextCard'

export function MissalScreen() {
  const { todayKey } = useApp()
  const [dateKey, setDateKey] = useState(todayKey)
  const [book, setBook] = usePersisted(loadNotes, persistNotes)
  const day = useMemo(() => liturgicalDay(fromIsoKey(dateKey)), [dateKey])
  return (
    <div className="page">
      <PageHeader eyebrow="Para ler antes da Missa" title="Missário" intro="A liturgia do dia, o sentido da semana e o caderno para guardar o que ficou no coração." />
      <DayPicker dateKey={dateKey} todayKey={todayKey} onChange={setDateKey} />
      <div className="missal-grid">
        <DaySummary day={day} />
        <WeekContextCard context={weekContext(day)} />
      </div>
      <MassSteps parts={MASS_PARTS} />
      <Notebook note={noteFor(book, dateKey)} onChange={(field, value) => setBook((b) => updateNote(b, dateKey, field, value))} />
      <PastNotes notes={pastNotes(book)} current={dateKey} onOpen={setDateKey} />
    </div>
  )
}
