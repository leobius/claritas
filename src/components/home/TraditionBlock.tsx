import { dayCard } from '../../content/dayCard'
import type { LiturgicalDay } from '../../liturgy/types'
import { Costumes, LiveToday } from '../day/Costumes'

export function TraditionBlock({ day }: { readonly day: LiturgicalDay }) {
  const card = dayCard(day)
  const live = card.paraViverHoje ?? card.pratica
  if (card.costumes.length === 0 && !live) return null
  return (
    <section className="tradition" aria-label="A tradição do dia">
      <p className="eyebrow">{card.faixa}</p>
      <Costumes costumes={card.costumes} headingLevel="h2" />
      <LiveToday text={live} />
      {card.oracao && <p className="tradition-prayer">“{card.oracao}”</p>}
    </section>
  )
}
