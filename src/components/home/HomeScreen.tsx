import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { addDays, fromIsoKey, isoKey } from '../../liturgy/dates'
import { MomentCard } from '../prayers/MomentCard'
import { BibleTile } from './BibleTile'
import { GospelTile } from './GospelTile'
import { HomeRows } from './HomeRows'
import { TodayHero } from './TodayHero'
import { WeekStrip } from './WeekStrip'

interface Choice {
  readonly key: string
  readonly chosenOn: string
}

export function HomeScreen() {
  const { todayKey } = useApp()
  const [choice, setChoice] = useState<Choice | null>(null)
  const selectedKey = choice?.chosenOn === todayKey ? choice.key : todayKey
  const day = useMemo(() => liturgicalDay(fromIsoKey(selectedKey)), [selectedKey])
  const select = (key: string) => setChoice({ key, chosenOn: todayKey })
  return (
    <div className="home" data-cor={day.color}>
      <TodayHero
        day={day}
        isToday={selectedKey === todayKey}
        onMove={(days) => select(isoKey(addDays(day.date, days)))}
        onToday={() => setChoice(null)}
      />
      <WeekStrip selectedKey={selectedKey} onSelect={select} />
      <div className="home-tiles">
        <GospelTile day={day} />
        <BibleTile />
        <MomentCard compact />
      </div>
      <HomeRows day={day} />
    </div>
  )
}
