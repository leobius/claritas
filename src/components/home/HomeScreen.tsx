import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { useClockValue } from '../../app/useClockValue'
import { greeting } from '../../home/greeting'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { longDate, SEASON_LABEL } from '../../liturgy/labels'
import { enabledWidgets } from '../../storage/preferences'
import { SpecialBanner } from '../specials/SpecialBanner'
import { Icon } from '../ui/Icon'
import { TodayHero } from './TodayHero'
import { TraditionBlock } from './TraditionBlock'
import { WeekStrip } from './WeekStrip'
import { WidgetSlot } from './WidgetSlot'

const readHour = () => new Date().getHours()

function Masthead({ date, season }: { readonly date: Date; readonly season: string }) {
  const { open } = useApp()
  return (
    <header className="masthead">
      <button type="button" className="icon-button" aria-label="Santos" onClick={() => open({ kind: 'santos' })}>
        <Icon name="santos" />
      </button>
      <div className="masthead-center">
        <p className="wordmark">Claritas</p>
        <p className="masthead-date">
          {longDate(date)}
          <span>{season}</span>
        </p>
      </div>
      <div className="masthead-actions">
        <button type="button" className="icon-button" aria-label="Salvos" onClick={() => open({ kind: 'salvos' })}>
          <Icon name="salvos" />
        </button>
        <button type="button" className="icon-button" aria-label="Ajustes" onClick={() => open({ kind: 'ajustes' })}>
          <Icon name="engrenagem" />
        </button>
      </div>
    </header>
  )
}

export function HomeScreen() {
  const { todayKey, prefs, open } = useApp()
  const day = useMemo(() => liturgicalDay(fromIsoKey(todayKey)), [todayKey])
  const hour = useClockValue(readHour)
  return (
    <div className="home">
      <Masthead date={day.date} season={SEASON_LABEL[day.season]} />
      <div className="salutation">
        <p className="salutation-praise">Louvado seja Nosso Senhor Jesus Cristo</p>
        <h1>{greeting(hour, prefs.name)}.</h1>
      </div>
      <WeekStrip />
      <SpecialBanner />
      <TodayHero day={day} />
      <TraditionBlock day={day} />
      <div className="ornament section-rule">
        <span>Para acompanhar o dia</span>
      </div>
      <section className="widget-grid" aria-label="Para acompanhar o dia">
        {enabledWidgets(prefs).map((id) => (
          <WidgetSlot key={id} id={id} day={day} />
        ))}
      </section>
      <button type="button" className="button secondary wide-center" onClick={() => open({ kind: 'ajustes' })}>
        <Icon name="ajustes" />
        Escolher o que aparece aqui
      </button>
    </div>
  )
}
