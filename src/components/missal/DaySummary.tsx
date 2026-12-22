import { RANK_LABEL, SEASON_LABEL, seasonalTitle, weekLabel } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { sundayCycle, weekdayCycle } from '../../missal'
import { ColorChip } from '../ui/ColorChip'

function Fact({ label, value }: { readonly label: string; readonly value: string }) {
  return (
    <div className="fact">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export function DaySummary({ day }: { readonly day: LiturgicalDay }) {
  const week = weekLabel(day.week)
  return (
    <section className="panel day-summary" aria-labelledby="missal-day-title">
      <p className="eyebrow">Liturgia do dia</p>
      <h2 id="missal-day-title" className="summary-title">{day.title}</h2>
      {day.celebration && (
        <p className="summary-rank">
          {RANK_LABEL[day.celebration.rank]} · {seasonalTitle(day)}
        </p>
      )}
      <div className="chip-row center">
        <ColorChip color={day.color} />
      </div>
      <dl className="facts">
        <Fact label="Tempo" value={SEASON_LABEL[day.season]} />
        <Fact label="Semana" value={week ?? 'Oitava e festas'} />
        <Fact label="Domingos" value={`Ano ${sundayCycle(day)}`} />
        <Fact label="Dias de semana" value={`Ano ${weekdayCycle(day) === 'I' ? 'ímpar (I)' : 'par (II)'}`} />
      </dl>
      {day.commemorations.length > 0 && (
        <p className="summary-note">Também se pode lembrar: {day.commemorations.map((c) => c.name).join('; ')}.</p>
      )}
      {day.devotions.length > 0 && (
        <p className="summary-note">No Martirológio e na devoção popular: {day.devotions.map((c) => c.name).join('; ')}.</p>
      )}
    </section>
  )
}
