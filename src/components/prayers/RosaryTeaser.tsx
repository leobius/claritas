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
        <Icon name="terco" />
      </span>
      <span className="feature-text">
        <strong>Rezar o terço</strong>
        <small>{mysteries ? `Hoje: ${mysteries.nome}` : 'As contas, as orações e os mistérios'}</small>
      </span>
    </button>
  )
}
