import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { IMAGES } from '../../content/images'
import { daysAwayLabel, longDate, RANK_LABEL } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { nextMajorFeast } from '../../liturgy/upcoming'
import { WidgetFrame } from './WidgetFrame'

export function NextFeastWidget({ day }: { readonly day: LiturgicalDay }) {
  const { openDay } = useApp()
  const next = useMemo(() => nextMajorFeast(day.date), [day])
  if (!next?.day.celebration) return null
  const { celebration } = next.day
  const art = IMAGES[celebration.id]
  return (
    <WidgetFrame
      title="Próxima festa"
      meta={<span className="card-meta">{daysAwayLabel(next.daysAway)}</span>}
      footer={<button type="button" className="button secondary" onClick={() => openDay(next.day)}>Ver a mensagem do dia</button>}
    >
      <div className="feast-row large">
        {art && <img src={art.arquivo} alt="" style={{ objectPosition: art.posicao }} />}
        <span>
          <strong>{celebration.name}</strong>
          <small>{longDate(next.day.date)} · {RANK_LABEL[celebration.rank]}</small>
        </span>
      </div>
    </WidgetFrame>
  )
}
