import { useApp } from '../../app/context'
import { dayOfYear, prayerOfDay, teaser } from '../../home/daily'
import type { LiturgicalDay } from '../../liturgy/types'
import { mysteriesForWeekday, PRAYERS } from '../../prayers'
import { RowLink, WidgetFrame } from './WidgetFrame'

export function PrayerOfDayWidget({ day }: { readonly day: LiturgicalDay }) {
  const { open, selectTab } = useApp()
  const prayer = prayerOfDay(PRAYERS, dayOfYear(day.date))
  const mysteries = mysteriesForWeekday(day.date.getUTCDay())
  return (
    <WidgetFrame title="Oração do dia">
      {prayer ? (
        <>
          <p className="card-strong">{prayer.titulo}</p>
          <p className="card-text">{teaser(prayer.resumo, 160)}</p>
        </>
      ) : (
        <p className="card-text">As orações da Igreja, com texto e explicação, estão sendo preparadas.</p>
      )}
      <div className="row-links">
        {prayer && <RowLink title="Rezar agora" detail={prayer.quando ? teaser(prayer.quando, 60) : undefined} onClick={() => open({ kind: 'oracao', id: prayer.id })} />}
        {mysteries && <RowLink title="Rezar o terço" detail={`Hoje: ${mysteries.nome}`} onClick={() => open({ kind: 'terco' })} />}
        {!prayer && !mysteries && <RowLink title="Ver orações" onClick={() => selectTab('oracoes')} />}
      </div>
    </WidgetFrame>
  )
}
