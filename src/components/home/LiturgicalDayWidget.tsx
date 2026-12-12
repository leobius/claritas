import { useApp } from '../../app/context'
import { dayCard } from '../../content/dayCard'
import { IMAGES } from '../../content/images'
import { COLOR_LABEL, RANK_LABEL, seasonalTitle, shortDate, weekLine } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { saintForCelebration } from '../../saints'
import { RowLink, WidgetFrame } from './WidgetFrame'

export function LiturgicalDayWidget({ day }: { readonly day: LiturgicalDay }) {
  const { selectTab } = useApp()
  const featured = day.celebration ?? day.commemorations[0]
  const saint = saintForCelebration(featured?.id)
  const art = featured ? IMAGES[featured.id] : undefined
  const rank = day.celebration ? RANK_LABEL[day.celebration.rank] : 'Dia de semana'
  return (
    <WidgetFrame
      title="Liturgia do dia"
      meta={
        <span className={`color-meta color-${day.color}`}>
          <span className="color-dot" aria-hidden="true" />
          {COLOR_LABEL[day.color].toLowerCase()}
        </span>
      }
      footer={<RowLink title="Ver a liturgia completa" detail="O sentido da semana, a Missa e o caderno" onClick={() => selectTab('missario')} />}
    >
      <p className="card-overline">Hoje, {shortDate(day.date)} · {rank}</p>
      <p className="card-big-title">{day.celebration ? day.celebration.name.split(',')[0] : seasonalTitle(day)}</p>
      <p className="card-subline">{weekLine(day.season, day.week)}</p>
      {featured && (
        <div className="feast-row">
          {art && <img src={art.arquivo} alt="" style={{ objectPosition: art.posicao }} />}
          <span>
            <strong>{featured.name.split(',')[0]}</strong>
            <small>{saint?.subtitulo ?? dayCard(day).titulo}</small>
          </span>
        </div>
      )}
    </WidgetFrame>
  )
}
