import { useEffect, useRef } from 'react'
import { dayCard } from '../content/dayCard'
import { MONTH_SHORT } from '../liturgy/format'
import type { LiturgicalDay } from '../liturgy/types'
import { saintForCelebration } from '../saints'
import { Illustration } from './Illustration'
import { Ribbon, TitleFrame, WaxSeal } from './Ornaments'

interface Props {
  readonly day: LiturgicalDay | null
  readonly onClose: () => void
  readonly onOpenSaint: (saintId: string) => void
}

export function DayCardDialog({ day, onClose, onOpenSaint }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (day && !dialog.open) dialog.showModal()
    if (!day && dialog.open) dialog.close()
  }, [day])

  const card = day ? dayCard(day) : null
  const saint = saintForCelebration(day?.celebration?.id ?? day?.commemorations[0]?.id)

  return (
    <dialog
      ref={ref}
      className="card-dialog"
      aria-labelledby="day-card-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {day && card && (
        <article className="parchment">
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
              <p>{card.texto}</p>
              {card.pratica && (
                <>
                  <p className="divider" aria-hidden="true">✦</p>
                  <p>{card.pratica}</p>
                </>
              )}
              {card.oracao && (
                <p className="prayer">
                  <strong>Oração:</strong> “{card.oracao}”
                </p>
              )}
            </div>
            <WaxSeal />
            {card.arte && (
              <p className="art-credit">
                {card.arte.titulo}, {card.arte.autor} ({card.arte.data}). {card.arte.licenca}.
              </p>
            )}
          </div>
          {saint && (
            <button type="button" className="button primary saint-button" onClick={() => onOpenSaint(saint.id)}>
              História e milagres de {saint.nome}
            </button>
          )}
          <button type="button" className="button secondary close-button" onClick={onClose}>
            Fechar
          </button>
        </article>
      )}
    </dialog>
  )
}
