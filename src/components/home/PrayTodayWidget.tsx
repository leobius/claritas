import { useApp } from '../../app/context'
import { dayCard } from '../../content/dayCard'
import type { LiturgicalDay } from '../../liturgy/types'
import { PrayToday } from '../day/PrayToday'
import { WidgetFrame } from './WidgetFrame'

export function PrayTodayWidget({ day }: { readonly day: LiturgicalDay }) {
  const { selectTab } = useApp()
  const { oracoes } = dayCard(day)
  return (
    <WidgetFrame title="Para rezar hoje">
      {oracoes.length > 0 ? (
        <PrayToday suggestions={oracoes} showLabel={false} />
      ) : (
        <>
          <p className="card-text">Hoje não há uma oração própria sugerida. As orações da Igreja estão sempre à mão.</p>
          <button type="button" className="button secondary small" onClick={() => selectTab('oracoes')}>Ver orações</button>
        </>
      )}
    </WidgetFrame>
  )
}
