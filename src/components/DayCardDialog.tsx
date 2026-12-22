import { useEffect, useRef } from 'react'
import { dayCard } from '../content/dayCard'
import { leadCelebration } from '../liturgy/featured'
import { MONTH_SHORT } from '../liturgy/format'
import type { LiturgicalDay } from '../liturgy/types'
import { saintForCelebration } from '../saints'
import { CardContentView } from './card/CardContentView'
import { ShareCardButton } from './card/ShareCardButton'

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
  const saint = saintForCelebration(card?.destaque?.id ?? (day ? leadCelebration(day)?.id : undefined))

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
          <CardContentView day={day} card={card} />
          <div className="card-actions">
            {saint && (
              <button type="button" className="button primary" onClick={() => onOpenSaint(saint.id)}>
                História de {saint.nome}
              </button>
            )}
            <ShareCardButton card={card} dateLabel={`${day.date.getUTCDate()} ${MONTH_SHORT[day.date.getUTCMonth()]}`} liturgicalLine={day.title} />
            <button type="button" className="button secondary" onClick={onClose}>
              Fechar
            </button>
          </div>
        </article>
      )}
    </dialog>
  )
}
