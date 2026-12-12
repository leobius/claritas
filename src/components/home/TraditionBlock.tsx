import { useApp } from '../../app/context'
import { dayCard } from '../../content/dayCard'
import type { LiturgicalDay } from '../../liturgy/types'

export function TraditionBlock({ day }: { readonly day: LiturgicalDay }) {
  const { openDay } = useApp()
  const card = dayCard(day)
  return (
    <section className="tradition" aria-labelledby="tradition-title">
      <p className="eyebrow">{card.faixa}</p>
      <h2 id="tradition-title">Tradição do dia</h2>
      <p className="tradition-text">{card.tradicao}</p>
      {card.pratica && (
        <p className="tradition-purpose">
          <span>Propósito</span> {card.pratica}
        </p>
      )}
      {card.oracao && <p className="tradition-prayer">“{card.oracao}”</p>}
      <button type="button" className="button secondary small" onClick={() => openDay(day)}>
        Abrir e compartilhar o cartão
      </button>
    </section>
  )
}
