import { useApp } from '../../app/context'
import type { LiturgicalDay } from '../../liturgy/types'
import { readingsFor } from '../../missal/lectionary'
import { readingOptions } from '../../missal/lectionary/citation'

export function GospelTile({ day }: { readonly day: LiturgicalDay }) {
  const { open, selectTab } = useApp()
  const gospel = readingOptions(readingsFor(day)?.evangelho ?? '')[0]?.main
  const read = () => (gospel ? open({ kind: 'evangelho', data: day.key }) : selectTab('missario', { parte: 'dia', data: day.key }))
  return (
    <button type="button" className="day-tile gospel-tile" onClick={read}>
      <small>{gospel ? 'Evangelho' : 'Missário'}</small>
      <strong>{gospel ? gospel.book : 'Preparar a Santa Missa'}</strong>
      {gospel && <span>{gospel.place}</span>}
    </button>
  )
}
