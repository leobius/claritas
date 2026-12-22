import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { COLOR_LABEL } from '../../liturgy/labels'
import { WEEKDAY_NAMES } from '../../liturgy/titles'
import type { LiturgicalDay } from '../../liturgy/types'
import { weekOf } from '../../liturgy/week'

function dayLabel(day: LiturgicalDay, isToday: boolean): string {
  const name = WEEKDAY_NAMES[day.date.getUTCDay()]
  return `${isToday ? 'Hoje, ' : ''}${name}, dia ${day.date.getUTCDate()}. ${day.title}. Cor ${COLOR_LABEL[day.color].toLowerCase()}.`
}

export function WeekStrip() {
  const { todayKey, openDay } = useApp()
  const week = useMemo(() => weekOf(todayKey), [todayKey])
  return (
    <ol className="week-strip" aria-label="A semana na Igreja">
      {week.map((day) => {
        const isToday = day.key === todayKey
        const isFeast = day.celebration?.rank === 'solenidade' || day.celebration?.rank === 'festa'
        return (
          <li key={day.key}>
            <button
              type="button"
              className={['week-day', `color-${day.color}`, isToday ? 'is-today' : ''].filter(Boolean).join(' ')}
              aria-label={dayLabel(day, isToday)}
              aria-current={isToday ? 'date' : undefined}
              onClick={() => openDay(day)}
            >
              <span className="week-letter">{WEEKDAY_NAMES[day.date.getUTCDay()].slice(0, 3)}</span>
              <span className="week-number">{day.date.getUTCDate()}</span>
              <span className={day.isSunday || isFeast ? 'week-light is-feast' : 'week-light'} />
            </button>
          </li>
        )
      })}
    </ol>
  )
}
