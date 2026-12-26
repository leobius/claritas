import { useState } from 'react'
import { useApp } from '../../app/context'
import { fromIsoKey } from '../../liturgy/dates'
import { day1962 } from '../../tridentine/calendar1962'
import { ColorLine } from '../missal/ColorLine'
import { DayPicker } from '../missal/DayPicker'

export function Today1962() {
  const { todayKey } = useApp()
  const [dateKey, setDateKey] = useState(todayKey)
  const day = day1962(fromIsoKey(dateKey))
  return (
    <section className="day-1962" aria-labelledby="day-1962-title">
      <DayPicker dateKey={dateKey} todayKey={todayKey} onChange={setDateKey} />
      <div className="day-summary">
        <h2 id="day-1962-title">{day.titulo ?? day.tempo}</h2>
        <ColorLine color={day.cor} details={day.titulo ? [day.tempo] : []} />
        {day.notas.map((note) => (
          <p key={note}>{note}</p>
        ))}
        <p>A cor é a do tempo; numa festa de santo pode ser outra.</p>
      </div>
    </section>
  )
}
