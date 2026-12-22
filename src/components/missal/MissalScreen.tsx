import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { MASS_PARTS, weekContext } from '../../missal'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { DayPicker } from './DayPicker'
import { DaySummary } from './DaySummary'
import { MassSteps } from './MassSteps'
import { NotebookView } from './NotebookView'
import { ReadingsCard } from './ReadingsCard'
import { TridentineView } from './TridentineView'
import { WeekContextCard } from './WeekContextCard'
import { dayCard } from '../../content/dayCard'
import { PrayToday } from '../day/PrayToday'
import { TraditionBlock } from '../home/TraditionBlock'

type View = 'dia' | 'missa' | 'tridentina' | 'caderno'

const VIEWS: readonly { readonly id: View; readonly label: string }[] = [
  { id: 'dia', label: 'O dia' },
  { id: 'missa', label: 'A Missa' },
  { id: 'tridentina', label: 'Tridentina' },
  { id: 'caderno', label: 'Caderno' },
]

export function MissalScreen() {
  const { todayKey } = useApp()
  const [view, setView] = useState<View>('dia')
  const [dateKey, setDateKey] = useState(todayKey)
  const day = useMemo(() => liturgicalDay(fromIsoKey(dateKey)), [dateKey])
  return (
    <div className="page">
      <PageHeader eyebrow="Para ler antes da Missa" title="Missário" />
      <Segmented label="Partes do Missário" options={VIEWS} value={view} onChange={setView} />
      {view === 'dia' && (
        <>
          <DayPicker dateKey={dateKey} todayKey={todayKey} onChange={setDateKey} />
          <div className="missal-grid">
            <DaySummary day={day} />
            <ReadingsCard day={day} />
            <WeekContextCard context={weekContext(day)} />
          </div>
          <TraditionBlock day={day} compact />
          {dayCard(day).oracoes.length > 0 && (
            <section className="panel">
              <PrayToday suggestions={dayCard(day).oracoes} />
            </section>
          )}
          <button type="button" className="button secondary wide-center" onClick={() => setView('caderno')}>
            Anotar sobre a Missa deste dia
          </button>
        </>
      )}
      {view === 'missa' && <MassSteps parts={MASS_PARTS} />}
      {view === 'tridentina' && (
        <>
          <DayPicker dateKey={dateKey} todayKey={todayKey} onChange={setDateKey} />
          <TridentineView dateKey={dateKey} />
        </>
      )}
      {view === 'caderno' && <NotebookView dateKey={dateKey} onChangeDate={setDateKey} />}
    </div>
  )
}
