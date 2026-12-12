import type { DayCard } from '../../content/types'
import { MONTH_SHORT } from '../../liturgy/format'
import type { LiturgicalDay } from '../../liturgy/types'
import { Illustration } from '../Illustration'
import { Ribbon, TitleFrame, WaxSeal } from '../Ornaments'

export function CardContentView({ day, card }: { readonly day: LiturgicalDay; readonly card: DayCard }) {
  return (
    <div className="parchment-inner">
      <div className="medallion">
        {card.arte ? (
          <img src={card.arte.arquivo} alt={card.arte.titulo} style={{ objectPosition: card.arte.posicao }} />
        ) : (
          <Illustration id={card.ilustracao} />
        )}
      </div>
      <Ribbon text={card.faixa} />
      <TitleFrame>
        <h2 id="day-card-title">
          {day.date.getUTCDate()} {MONTH_SHORT[day.date.getUTCMonth()]} · {card.titulo}
        </h2>
      </TitleFrame>
      <p className={`liturgical-line color-${day.color}`}>
        <span className="color-dot" aria-hidden="true" />
        {day.title}
      </p>
      <div className="card-body">
        <p className="card-lead">{card.texto}</p>
        <section className="card-tradition" aria-label="Tradição do dia">
          <p className="card-section-label">Tradição do dia</p>
          <p>{card.tradicao}</p>
        </section>
        {card.pratica && (
          <section className="card-purpose">
            <p className="card-section-label">Propósito</p>
            <p>{card.pratica}</p>
          </section>
        )}
        {card.oracao && <p className="card-prayer">“{card.oracao}”</p>}
      </div>
      <WaxSeal />
      {card.arte && (
        <p className="art-credit">
          {card.arte.titulo}, {card.arte.autor} ({card.arte.data}). {card.arte.licenca}.
        </p>
      )}
    </div>
  )
}
