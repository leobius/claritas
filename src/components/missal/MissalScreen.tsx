import { useCallback, useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { useClockValue } from '../../app/useClockValue'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { MASS_PARTS, weekContext } from '../../missal'
import { writingDay, type Writing } from '../../missal/writingDay'
import { PageHeader } from '../ui/PageHeader'
import { Segmented } from '../ui/Segmented'
import { WeekStrip } from '../home/WeekStrip'
import { DateButton } from './DateButton'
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

function viewFor(parte: string | undefined): View {
  return VIEWS.find((item) => item.id === parte)?.id ?? 'dia'
}

interface NotebookProps {
  readonly chosenKey: string | undefined
  readonly writing: Writing | null
  readonly onWrite: (writing: Writing) => void
  readonly onChangeDate: (key: string) => void
}

function TonightNotebook({ chosenKey, writing, onWrite, onChangeDate }: NotebookProps) {
  const { todayKey } = useApp()
  const readDay = useCallback(() => writingDay(writing, todayKey, Date.now()), [writing, todayKey])
  const openDay = useClockValue(readDay)
  const dateKey = chosenKey ?? openDay
  return <NotebookView dateKey={dateKey} onChangeDate={onChangeDate} onWrite={() => onWrite({ dia: dateKey, em: Date.now() })} />
}

interface Props {
  readonly parte?: string
  readonly data?: string
}

export function MissalScreen({ parte, data }: Props) {
  const { open, todayKey } = useApp()
  const [view, setView] = useState<View>(() => viewFor(parte))
  const [chosenKey, setDateKey] = useState(data)
  const [writing, setWriting] = useState<Writing | null>(null)
  const dateKey = chosenKey ?? todayKey
  const day = useMemo(() => liturgicalDay(fromIsoKey(dateKey)), [dateKey])
  return (
    <div className="page">
      <PageHeader title="Missário" action={view === 'dia' && <DateButton dateKey={dateKey} onChange={setDateKey} />} />
      <Segmented label="Partes do Missário" options={VIEWS} value={view} onChange={setView} />
      {view === 'dia' && (
        <>
          <WeekStrip selectedKey={dateKey} onSelect={setDateKey} />
          <DaySummary day={day} />
          <ReadingsCard day={day} onReadGospel={() => open({ kind: 'evangelho', data: dateKey })} />
          <WeekContextCard key={dateKey} context={weekContext(day)} />
          <TraditionBlock day={day} />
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
      {view === 'caderno' && <TonightNotebook chosenKey={chosenKey} writing={writing} onWrite={setWriting} onChangeDate={setDateKey} />}
    </div>
  )
}
