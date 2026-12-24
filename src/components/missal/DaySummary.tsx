import { shortCelebrationName } from '../../liturgy/format'
import { ownDayLabel, rankLabel, seasonalTitle } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { ColorLine } from './ColorLine'

function celebrationDetails(day: LiturgicalDay): readonly string[] {
  if (!day.celebration) return []
  const own = ownDayLabel(day.celebration)
  return own ? [own] : [rankLabel(day.celebration), seasonalTitle(day)]
}

export function DaySummary({ day }: { readonly day: LiturgicalDay }) {
  const others = [...day.commemorations, ...day.devotions].map((c) => shortCelebrationName(c.name))
  return (
    <section className="day-summary" aria-labelledby="missal-day-title">
      <h2 id="missal-day-title">{day.title}</h2>
      <ColorLine color={day.color} details={celebrationDetails(day)} />
      {others.length > 0 && <p>Também neste dia: {others.join('; ')}</p>}
    </section>
  )
}
