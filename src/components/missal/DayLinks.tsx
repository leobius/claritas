import { useApp } from '../../app/context'
import { dayCard } from '../../content/dayCard'
import { messageSummary } from '../../content/messageSummary'
import type { LiturgicalDay } from '../../liturgy/types'
import { Icon, type IconName } from '../ui/Icon'

interface LinkProps {
  readonly icon: IconName
  readonly title: string
  readonly note: string
  readonly onClick: () => void
}

function DayLink({ icon, title, note, onClick }: LinkProps) {
  return (
    <li>
      <button type="button" className="day-link" onClick={onClick}>
        <Icon name={icon} />
        <span className="day-link-text">
          <strong>{title}</strong>
          <small>{note}</small>
        </span>
        <Icon name="avancar" className="day-link-arrow" />
      </button>
    </li>
  )
}

export function DayLinks({ day, onWrite }: { readonly day: LiturgicalDay; readonly onWrite: () => void }) {
  const { openDay } = useApp()
  return (
    <ul className="panel day-links" aria-label="Mais sobre este dia">
      <DayLink icon="estrela" title="Mensagem do dia" note={messageSummary(dayCard(day))} onClick={() => openDay(day)} />
      <DayLink icon="caderno" title="Anotar no caderno" note="Antes, durante e depois da Santa Missa" onClick={onWrite} />
    </ul>
  )
}
