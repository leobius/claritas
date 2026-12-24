import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { useSwipe } from '../../app/useSwipe'
import { monthDays } from '../../liturgy/calendar'
import { fromIsoKey } from '../../liturgy/dates'
import { isMajorFeast } from '../../liturgy/featured'
import { WEEKDAY_SHORT } from '../../liturgy/format'
import { COLOR_NAME } from '../../liturgy/labels'
import { shiftMonth, type MonthRef } from '../../liturgy/month'
import { MONTH_NAMES, WEEKDAY_NAMES } from '../../liturgy/titles'
import type { LiturgicalDay } from '../../liturgy/types'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { MonthFeasts } from './MonthFeasts'
import { SelectedDay } from './SelectedDay'

function monthOf(key: string): MonthRef {
  const date = fromIsoKey(key)
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 }
}

interface CellProps {
  readonly day: LiturgicalDay
  readonly isToday: boolean
  readonly isSelected: boolean
  readonly onSelect: () => void
}

function cellLabel(day: LiturgicalDay, isToday: boolean): string {
  const { date } = day
  const name = `${WEEKDAY_NAMES[date.getUTCDay()]}, ${date.getUTCDate()} de ${MONTH_NAMES[date.getUTCMonth()]}`
  return `${isToday ? 'Hoje, ' : ''}${name}. ${day.title}. Cor ${COLOR_NAME[day.color]}.`
}

function DayCell({ day, isToday, isSelected, onSelect }: CellProps) {
  const classes = ['day-cell', isToday && 'is-today', isSelected && 'is-selected', isMajorFeast(day) && 'is-feast']
  return (
    <button
      type="button"
      data-cor={day.color}
      className={classes.filter(Boolean).join(' ')}
      onClick={onSelect}
      aria-label={cellLabel(day, isToday)}
      aria-pressed={isSelected}
    >
      <span className="day-number">{day.date.getUTCDate()}</span>
      <span className="day-dot" aria-hidden="true" />
    </button>
  )
}

export function Calendar() {
  const { todayKey, openDay: onOpenDay } = useApp()
  const [chosenMonth, setMonth] = useState<MonthRef>()
  const [chosenKey, setSelectedKey] = useState<string>()
  const month = chosenMonth ?? monthOf(todayKey)
  const selectedKey = chosenKey ?? todayKey
  const days = useMemo(() => monthDays(month.year, month.month), [month.year, month.month])
  const swipe = useSwipe((direction) => setMonth(shiftMonth(month, direction)))
  const leading = days[0].date.getUTCDay()
  const isCurrentMonth = days.some((day) => day.key === todayKey)
  const selected = days.find((day) => day.key === selectedKey)
  const goToToday = () => {
    setSelectedKey(undefined)
    setMonth(undefined)
  }
  return (
    <div className="page">
      <PageHeader
        showBack
        title="Calendário"
        action={!isCurrentMonth && <button type="button" className="button secondary small" onClick={goToToday}>Hoje</button>}
      />
      <section className="calendar" aria-label="Calendário litúrgico">
        <header className="calendar-header">
          <h2>{MONTH_NAMES[month.month - 1]} <span>{month.year}</span></h2>
          <button type="button" className="icon-button" onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Mês anterior">
            <Icon name="voltar" />
          </button>
          <button type="button" className="icon-button" onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Próximo mês">
            <Icon name="avancar" />
          </button>
        </header>
        <div className="weekdays" aria-hidden="true">
          {WEEKDAY_SHORT.map((name) => <span key={name}>{name}</span>)}
        </div>
        <div className="days-grid" {...swipe}>
          {Array.from({ length: leading }, (_, i) => <span key={`blank-${i}`} aria-hidden="true" />)}
          {days.map((day) => (
            <DayCell
              key={day.key}
              day={day}
              isToday={day.key === todayKey}
              isSelected={day.key === selectedKey}
              onSelect={() => setSelectedKey(day.key)}
            />
          ))}
        </div>
      </section>
      {selected && <SelectedDay day={selected} onOpen={() => onOpenDay(selected)} />}
      <MonthFeasts days={days} monthName={MONTH_NAMES[month.month - 1]} onOpenDay={onOpenDay} />
    </div>
  )
}
