import { useApp } from '../../app/context'
import { dayCard } from '../../content/dayCard'
import { IMAGES } from '../../content/images'
import { leadCelebration } from '../../liturgy/featured'
import { shortCelebrationName } from '../../liturgy/format'
import { COLOR_LABEL, RANK_LABEL, seasonalTitle, shortDate, weekLine } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { readingsFor } from '../../missal/lectionary'
import { readingOptions } from '../../missal/lectionary/citation'
import { saintForCelebration } from '../../saints'
import { RowLink, WidgetFrame } from './WidgetFrame'

export function LiturgicalDayWidget({ day }: { readonly day: LiturgicalDay }) {
  const { selectTab } = useApp()
  const featured = leadCelebration(day)
  const saint = saintForCelebration(featured?.id)
  const art = featured ? IMAGES[featured.id] : undefined
  const name = featured ? shortCelebrationName(featured.name) : undefined
  const detail = saint?.subtitulo ?? dayCard(day).titulo
  // Em dia de festa o nome já está no título grande: a linha da pintura só traz o que acrescenta.
  const rowLines = [day.celebration ? undefined : name, detail === name ? undefined : detail].filter((line) => line !== undefined)
  const gospel = readingOptions(readingsFor(day)?.evangelho ?? '')[0]?.main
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
      <p className="card-big-title">{day.celebration ? name : seasonalTitle(day)}</p>
      <p className="card-subline">{weekLine(day.season, day.week)}</p>
      {gospel && (
        <p className="gospel-line">
          <span>Evangelho</span> {gospel.book} {gospel.place}
        </p>
      )}
      {rowLines.length > 0 && (
        <div className="feast-row">
          {art && <img src={art.arquivo} alt="" style={{ objectPosition: art.posicao }} />}
          <span>
            <strong>{rowLines[0]}</strong>
            {rowLines[1] && <small>{rowLines[1]}</small>}
          </span>
        </div>
      )}
    </WidgetFrame>
  )
}
