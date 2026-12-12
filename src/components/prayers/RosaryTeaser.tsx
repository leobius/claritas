import { useApp } from '../../app/context'
import { fromIsoKey } from '../../liturgy/dates'
import { mysteriesForWeekday } from '../../prayers'
import { Icon } from '../ui/Icon'

export function RosaryTeaser() {
  const { open, todayKey } = useApp()
  const mysteries = mysteriesForWeekday(fromIsoKey(todayKey).getUTCDay())
  return (
    <button type="button" className="feature-card" onClick={() => open({ kind: 'terco' })}>
      <span className="feature-ornament" aria-hidden="true">
        <Icon name="cruz" />
      </span>
      <span className="feature-text">
        <span className="eyebrow">Passo a passo</span>
        <strong>Como rezar o terço</strong>
        <small>{mysteries ? `Hoje se meditam os ${mysteries.nome}.` : 'As contas, as orações e os mistérios de cada dia.'}</small>
      </span>
      <Icon name="avancar" className="feature-arrow" />
    </button>
  )
}
