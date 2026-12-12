import { useApp } from '../../app/context'
import { SEASON_TEXTS } from '../../content/fallback'
import { addDays } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { teaser } from '../../home/daily'
import { weekContext } from '../../missal'
import { WidgetFrame } from './WidgetFrame'

export function ReflectionWidget({ day }: { readonly day: LiturgicalDay }) {
  const { selectTab } = useApp()
  const context = weekContext(day)
  const sunday = addDays(day.date, -day.date.getUTCDay())
  const text = context.texto[0] ?? SEASON_TEXTS[day.season].texto
  return (
    <WidgetFrame
      title="Reflexão da semana"
      meta={<span className="card-meta">Semana de {shortDate(sunday)}</span>}
      footer={
        <button type="button" className="button secondary" onClick={() => selectTab('missario')}>
          Ler a reflexão completa
        </button>
      }
    >
      <p className="card-strong">{context.titulo}</p>
      <p className="card-text serif">{teaser(text, 240)}</p>
    </WidgetFrame>
  )
}
