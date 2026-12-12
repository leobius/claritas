import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { greeting } from '../../home/greeting'
import { liturgicalDay } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { longDate } from '../../liturgy/labels'
import { enabledWidgets } from '../../storage/preferences'
import { Icon } from '../ui/Icon'
import { SearchBox } from './SearchBox'
import { TodayHero } from './TodayHero'
import { WidgetSlot } from './WidgetSlot'

function TopBar({ date }: { readonly date: Date }) {
  const { open } = useApp()
  return (
    <header className="home-top">
      <p className="home-date">
        <span className="star" aria-hidden="true" />
        {longDate(date)}
      </p>
      <div className="home-top-actions">
        <button type="button" className="icon-button" aria-label="Santos" onClick={() => open({ kind: 'santos' })}>
          <Icon name="santos" />
        </button>
        <button type="button" className="icon-button" aria-label="Salvos" onClick={() => open({ kind: 'salvos' })}>
          <Icon name="salvos" />
        </button>
        <button type="button" className="icon-button" aria-label="Personalizar" onClick={() => open({ kind: 'personalizar' })}>
          <Icon name="ajustes" />
        </button>
      </div>
    </header>
  )
}

export function HomeScreen() {
  const { todayKey, prefs, open } = useApp()
  const day = useMemo(() => liturgicalDay(fromIsoKey(todayKey)), [todayKey])
  const [hour] = useState(() => new Date().getHours())
  const celebration = day.celebration?.name.split(',')[0]
  return (
    <div className="home">
      <TopBar date={day.date} />
      <div className="greeting">
        <h1>{greeting(hour, prefs.name)}</h1>
        <p>{celebration ? `Hoje a Igreja celebra ${celebration}. Conheça a história, depois a liturgia e a oração do dia.` : 'Comece pelo cartão do dia. Depois, a liturgia e a oração.'}</p>
      </div>
      <div className="home-columns">
        <div className="home-column">
          <TodayHero day={day} />
          <SearchBox />
        </div>
        <section className="home-column" aria-label="Seu dia">
          {enabledWidgets(prefs).map((id) => (
            <WidgetSlot key={id} id={id} day={day} />
          ))}
          <button type="button" className="button secondary wide" onClick={() => open({ kind: 'personalizar' })}>
            <Icon name="ajustes" />
            Personalizar a página Hoje
          </button>
        </section>
      </div>
    </div>
  )
}
