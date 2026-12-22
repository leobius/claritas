import { useApp } from '../../app/context'
import { MONTH_SHORT, WEEKDAY_SHORT } from '../../liturgy/format'
import { longDate } from '../../liturgy/labels'
import { massObligations } from '../../liturgy/obligation'
import type { ActiveSpecial } from '../../specials'
import type { SpecialBlock } from '../../specials/types'

interface Props {
  readonly block: Extract<SpecialBlock, { tipo: 'dias-de-missa' }>
  readonly active: ActiveSpecial
}

export function MassDaysBlock({ block, active }: Props) {
  const { todayKey, openDay } = useApp()
  const from = todayKey > active.periodo.inicio ? todayKey : active.periodo.inicio
  const days = massObligations(from, active.periodo.fim)
  if (days.length === 0) return null
  return (
    <section className="panel" aria-labelledby="mass-days-title">
      <h2 id="mass-days-title" className="panel-heading">{block.titulo}</h2>
      <p className="special-text">{block.texto}</p>
      <ul className="date-tiles">
        {days.map((day) => {
          const name = day.celebration?.name ?? day.title
          return (
            <li key={day.key}>
              <button type="button" className="date-tile" aria-label={`${longDate(day.date)}: ${name}`} onClick={() => openDay(day)}>
                <span className="date-tile-weekday">{WEEKDAY_SHORT[day.date.getUTCDay()]}</span>
                <span className="date-tile-day">{day.date.getUTCDate()}</span>
                <span className="date-tile-month">{MONTH_SHORT[day.date.getUTCMonth()]}</span>
                <span className="date-tile-name">{name}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="special-hint">Também vale a Missa da noite da véspera.</p>
    </section>
  )
}
