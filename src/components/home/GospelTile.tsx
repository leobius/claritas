import { useApp } from '../../app/context'
import type { LiturgicalDay } from '../../liturgy/types'
import { readingsFor } from '../../missal/lectionary'
import { readingOptions } from '../../missal/lectionary/citation'

export function GospelTile({ day }: { readonly day: LiturgicalDay }) {
  const { selectTab } = useApp()
  const gospel = readingOptions(readingsFor(day)?.evangelho ?? '')[0]?.main
  return (
    <button type="button" className="gospel-tile" onClick={() => selectTab('missario', { parte: 'dia', data: day.key })}>
      <small>{gospel ? 'Evangelho' : 'Missário'}</small>
      <strong>{gospel ? gospel.book : 'Preparar a Missa'}</strong>
      {gospel && <span>{gospel.place}</span>}
    </button>
  )
}
