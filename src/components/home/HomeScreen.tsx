import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { liturgicalDay } from '../../liturgy/calendar'
import { addDays, fromIsoKey, isoKey } from '../../liturgy/dates'
import { enabledWidgets } from '../../storage/preferences'
import { MomentCard } from '../prayers/MomentCard'
import { GospelTile } from './GospelTile'
import { HomeRows } from './HomeRows'
import { TodayHero } from './TodayHero'
import { WeekStrip } from './WeekStrip'
import { WidgetSlot } from './WidgetSlot'

interface Choice {
  readonly key: string
  readonly chosenOn: string
}

export function HomeScreen() {
  const { todayKey, prefs } = useApp()
  const [choice, setChoice] = useState<Choice | null>(null)
  const selectedKey = choice?.chosenOn === todayKey ? choice.key : todayKey
  const day = useMemo(() => liturgicalDay(fromIsoKey(selectedKey)), [selectedKey])
  const select = (key: string) => setChoice({ key, chosenOn: todayKey })
  const widgets = enabledWidgets(prefs)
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
        <MomentCard compact />
      </div>
      <HomeRows day={day} />
      {widgets.length > 0 && (
        <section className="widget-grid" aria-label="Seus cartões">
          {widgets.map((id) => (
            <WidgetSlot key={id} id={id} day={day} />
          ))}
        </section>
      )}
    </div>
  )
}
