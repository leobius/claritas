import { useApp } from '../../app/context'
import { RANK_LABEL } from '../../liturgy/labels'
import type { Celebration, LiturgicalDay } from '../../liturgy/types'
import { saintForCelebration } from '../../saints'
import { WidgetFrame } from './WidgetFrame'

function Row({ celebration }: { readonly celebration: Celebration }) {
  const { open } = useApp()
  const saint = saintForCelebration(celebration.id)
  return (
    <li className="saint-row">
      <span>
        <strong>{celebration.name}</strong>
        <small>{RANK_LABEL[celebration.rank]}</small>
      </span>
      {saint && (
        <button type="button" className="button secondary small" onClick={() => open({ kind: 'santo', id: saint.id })}>
          História
        </button>
      )}
    </li>
  )
}

export function SaintOfDayWidget({ day }: { readonly day: LiturgicalDay }) {
  const list = [day.celebration, ...day.commemorations].filter((c): c is Celebration => c !== undefined && c.kind !== 'tempo')
  return (
    <WidgetFrame title="Santos do dia">
      {list.length === 0 ? (
        <p className="card-text">Hoje não há memória de santo no calendário. O dia pertence ao tempo litúrgico.</p>
      ) : (
        <ul className="saint-rows">
          {list.map((celebration) => (
            <Row key={celebration.id} celebration={celebration} />
          ))}
        </ul>
      )}
    </WidgetFrame>
  )
}
