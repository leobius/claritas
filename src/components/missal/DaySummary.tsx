import { shortCelebrationName } from '../../liturgy/format'
import { ownDayLabel, rankLabel, seasonalTitle } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { sundayCycle, weekdayCycle } from '../../missal'
import { ColorChip } from '../ui/ColorChip'

function yearLabel(day: LiturgicalDay): string {
  if (day.isSunday) return `Ano ${sundayCycle(day)}`
  return weekdayCycle(day) === 'I' ? 'Ano ímpar' : 'Ano par'
}

export function DaySummary({ day }: { readonly day: LiturgicalDay }) {
  const others = [...day.commemorations, ...day.devotions].map((c) => shortCelebrationName(c.name))
  return (
    <section className="day-summary" aria-labelledby="missal-day-title">
      <h2 id="missal-day-title">{day.title}</h2>
      {day.celebration && <p>{ownDayLabel(day.celebration) ?? `${rankLabel(day.celebration)} · ${seasonalTitle(day)}`}</p>}
      {others.length > 0 && <p>Também neste dia: {others.join('; ')}</p>}
      <div className="chip-row">
        <ColorChip color={day.color} />
        <span className="year-chip">{yearLabel(day)}</span>
      </div>
    </section>
  )
}
