import { useApp } from '../../app/context'
import { NOVENAS } from '../../novenas'
import { bySeason, nextSeason } from '../../novenas/season'
import { seasonLabel } from '../../novenas/seasonText'
import { novenaState, stateLine } from '../../novenas/state'
import type { Novena } from '../../novenas/types'
import { isActive, novenaFor } from '../../storage/novenas'
import { NovenaCard } from './NovenaCard'

export function NovenaList() {
  const { novenas, todayKey, open } = useApp()
  const isRunning = ({ id }: Novena) => {
    const progress = novenaFor(novenas, id)
    return progress !== undefined && isActive(progress, todayKey)
  }
  const ordered = [...bySeason(NOVENAS, todayKey)].toSorted((a, b) => Number(isRunning(b)) - Number(isRunning(a)))
  const labelOf = (novena: Novena) => (isRunning(novena) ? stateLine(novenaState(novenaFor(novenas, novena.id), todayKey), novena.dias) : seasonLabel(nextSeason(novena, todayKey)))
  return (
    <ul className="novena-tiles">
      {ordered.map((novena, index) => (
        <li key={novena.id} className={index === 0 ? 'is-large' : undefined}>
          <NovenaCard novena={novena} label={labelOf(novena)} onOpen={() => open({ kind: 'oracao', id: novena.id })} />
        </li>
      ))}
    </ul>
  )
}
