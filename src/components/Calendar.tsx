import { useMemo } from 'react'
import { monthDays } from '../liturgy/calendar'
import { leadCelebration } from '../liturgy/featured'
import { calendarLabel, WEEKDAY_SHORT } from '../liturgy/format'
import { shiftMonth, type MonthRef } from '../liturgy/month'
import { MONTH_NAMES, WEEKDAY_NAMES } from '../liturgy/titles'
import type { LiturgicalDay } from '../liturgy/types'
import { Icon } from './ui/Icon'

interface Props {
  readonly month: MonthRef
  readonly todayKey: string
  readonly onChangeMonth: (month: MonthRef) => void
  readonly onToday: () => void
  readonly onSelectDay: (day: LiturgicalDay) => void
}

function cellLabel(day: LiturgicalDay): string {
  const d = day.date
  return `${WEEKDAY_NAMES[d.getUTCDay()]}, ${d.getUTCDate()} de ${MONTH_NAMES[d.getUTCMonth()]}. ${day.title}. Cor ${day.color}.`
}

function isFeast(day: LiturgicalDay): boolean {
  return day.celebration?.rank === 'solenidade' || day.celebration?.rank === 'festa'
}

function DayCell({ day, isToday, onSelect }: { day: LiturgicalDay; isToday: boolean; onSelect: () => void }) {
  const featured = leadCelebration(day)
  const classes = ['day-cell', `color-${day.color}`, isToday ? 'is-today' : '', day.isSunday ? 'is-sunday' : '', isFeast(day) ? 'is-feast' : '']
  return (
    <button type="button" className={classes.join(' ')} onClick={onSelect} aria-label={cellLabel(day)}>
      <span className="day-number">{day.date.getUTCDate()}</span>
      {featured && (
        <span className={day.celebration ? 'day-feast' : 'day-feast is-optional'}>
          {calendarLabel(featured.name)}
        </span>
      )}
      <span className="color-bar" aria-hidden="true" />
    </button>
  )
}

export function Calendar({ month, todayKey, onChangeMonth, onToday, onSelectDay }: Props) {
  const days = useMemo(() => monthDays(month.year, month.month), [month])
  const leading = days[0].date.getUTCDay()
  const isCurrentMonth = days.some((day) => day.key === todayKey)

  return (
    <section className="calendar" aria-label="Calendário litúrgico">
      <header className="calendar-header">
        <button type="button" className="icon-button" onClick={() => onChangeMonth(shiftMonth(month, -1))} aria-label="Mês anterior">
          <Icon name="voltar" />
        </button>
        <div className="calendar-title">
          <p className="eyebrow">Calendário litúrgico</p>
          <h1>
            {MONTH_NAMES[month.month - 1]} <span>{month.year}</span>
          </h1>
          {!isCurrentMonth && (
            <button type="button" className="button ghost small" onClick={onToday}>
              Voltar para hoje
            </button>
          )}
        </div>
        <button type="button" className="icon-button" onClick={() => onChangeMonth(shiftMonth(month, 1))} aria-label="Próximo mês">
          <Icon name="avancar" />
        </button>
      </header>
      <div className="weekdays" aria-hidden="true">
        {WEEKDAY_SHORT.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className="days-grid">
        {Array.from({ length: leading }, (_, i) => (
          <span key={`blank-${i}`} className="day-blank" aria-hidden="true" />
        ))}
        {days.map((day) => (
          <DayCell key={day.key} day={day} isToday={day.key === todayKey} onSelect={() => onSelectDay(day)} />
        ))}
      </div>
    </section>
  )
}
