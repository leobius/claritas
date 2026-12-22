import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { useSwipe } from '../../app/useSwipe'
import { addDays, fromIsoKey, isoKey } from '../../liturgy/dates'
import { isMajorFeast } from '../../liturgy/featured'
import { COLOR_NAME } from '../../liturgy/labels'
import { WEEKDAY_NAMES } from '../../liturgy/titles'
import type { LiturgicalDay } from '../../liturgy/types'
import { weekOf } from '../../liturgy/week'

const DAYS_IN_WEEK = 7

interface Props {
  readonly selectedKey: string
  readonly onSelect: (key: string) => void
}

function dayLabel(day: LiturgicalDay, isToday: boolean): string {
  const name = WEEKDAY_NAMES[day.date.getUTCDay()]
  return `${isToday ? 'Hoje, ' : ''}${name}, dia ${day.date.getUTCDate()}. ${day.title}. Cor ${COLOR_NAME[day.color]}.`
}

export function WeekStrip({ selectedKey, onSelect }: Props) {
  const { todayKey } = useApp()
  const week = useMemo(() => weekOf(selectedKey), [selectedKey])
  const swipe = useSwipe((direction) => onSelect(isoKey(addDays(fromIsoKey(selectedKey), direction * DAYS_IN_WEEK))))
  return (
    <ol className="week-strip" aria-label="A semana na Igreja" {...swipe}>
      {week.map((day) => {
        const isToday = day.key === todayKey
        const isSelected = day.key === selectedKey
        const classes = ['week-day', isSelected && 'is-selected', isToday && 'is-today', isMajorFeast(day) && 'is-feast']
        return (
          <li key={day.key} data-cor={day.color}>
            <button
              type="button"
              className={classes.filter(Boolean).join(' ')}
              aria-label={dayLabel(day, isToday)}
              aria-pressed={isSelected}
              onClick={() => onSelect(day.key)}
            >
              <span className="week-letter">{WEEKDAY_NAMES[day.date.getUTCDay()].slice(0, 3)}</span>
              <span className="week-number">{day.date.getUTCDate()}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}
