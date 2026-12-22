import { isMajorFeast } from '../../liturgy/featured'
import { shortCelebrationName } from '../../liturgy/format'
import { rankLabel } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { Icon } from '../ui/Icon'

interface Props {
  readonly days: readonly LiturgicalDay[]
  readonly monthName: string
  readonly onOpenDay: (day: LiturgicalDay) => void
}

export function MonthFeasts({ days, monthName, onOpenDay }: Props) {
  const feasts = days.filter(isMajorFeast)
  if (feasts.length === 0) return null
  return (
    <section className="month-feasts" aria-labelledby="month-feasts-title">
      <h2 id="month-feasts-title">Festas de {monthName}</h2>
      <ul>
        {feasts.map((day) => day.celebration && (
          <li key={day.key} data-cor={day.color}>
            <button type="button" onClick={() => onOpenDay(day)}>
              <span className="month-feast-day">{day.date.getUTCDate()}</span>
              <span className="month-feast-text">
                <strong>{shortCelebrationName(day.celebration.name)}</strong>
                <small>{rankLabel(day.celebration)}</small>
              </span>
              <Icon name="avancar" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
