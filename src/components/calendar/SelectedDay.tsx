import { dayCard } from '../../content/dayCard'
import { heroText } from '../../home/heroText'
import { celebrationsOf } from '../../liturgy/featured'
import { shortCelebrationName } from '../../liturgy/format'
import { longDate } from '../../liturgy/labels'
import type { LiturgicalDay } from '../../liturgy/types'
import { ColorChip } from '../ui/ColorChip'

export function SelectedDay({ day, onOpen }: { readonly day: LiturgicalDay; readonly onOpen: () => void }) {
  const card = dayCard(day)
  const { title, note } = heroText(day, card, { isToday: false, hour: 0, name: '' })
  const others = celebrationsOf(day).filter((c) => c.id !== card.destaque?.id).map((c) => shortCelebrationName(c.name))
  return (
    <section className="selected-day" data-cor={day.color} aria-live="polite" aria-label="Dia escolhido">
      {card.arte && <img src={card.arte.arquivo} alt="" style={{ objectPosition: card.arte.posicao }} />}
      <div className="selected-day-text">
        <small>{longDate(day.date)}</small>
        <h2>{title}</h2>
        <p>{note}</p>
        {others.length > 0 && <p>Também neste dia: {others.join('; ')}</p>}
        <ColorChip color={day.color} />
      </div>
      <button type="button" className="button primary" onClick={onOpen}>
        Mensagem do dia
      </button>
    </section>
  )
}
