import { useApp } from '../../app/context'
import { dayCard } from '../../content/dayCard'
import { teaser } from '../../home/daily'
import type { LiturgicalDay } from '../../liturgy/types'
import { WidgetFrame } from './WidgetFrame'

export function TraditionWidget({ day }: { readonly day: LiturgicalDay }) {
  const { openDay } = useApp()
  const card = dayCard(day)
  return (
    <WidgetFrame
      title="Tradição do dia"
      meta={<span className="card-meta">{card.faixa}</span>}
      footer={<button type="button" className="button secondary" onClick={() => openDay(day)}>Abrir o cartão do dia</button>}
    >
      <p className="card-strong">{card.titulo}</p>
      <p className="card-text">{teaser(card.pratica ?? card.texto, 200)}</p>
      {card.oracao && <p className="card-quote">{card.oracao}</p>}
    </WidgetFrame>
  )
}
