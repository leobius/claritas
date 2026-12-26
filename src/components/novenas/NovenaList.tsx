import { useApp } from '../../app/context'
import { NOVENAS } from '../../novenas'
import { bySeason, nextSeason } from '../../novenas/season'
import { seasonLabel } from '../../novenas/seasonText'
import { novenaState, stateLine } from '../../novenas/state'
import type { Novena } from '../../novenas/types'
import { isActive, novenaFor } from '../../storage/novenas'
import { PaintedTiles } from '../painted/PaintedTiles'

export function NovenaList() {
  const { novenas, todayKey, open } = useApp()
  const isRunning = ({ id }: Novena) => {
    const progress = novenaFor(novenas, id)
    return progress !== undefined && isActive(progress, todayKey)
  }
  const ordered = [...bySeason(NOVENAS, todayKey)].toSorted((a, b) => Number(isRunning(b)) - Number(isRunning(a)))
  const labelOf = (novena: Novena) => (isRunning(novena) ? stateLine(novenaState(novenaFor(novenas, novena.id), todayKey), novena.dias) : seasonLabel(nextSeason(novena, todayKey)))
  const tiles = ordered.map((novena) => {
    const { id, titulo, imagens, cor } = novena
    return { id, titulo, cor, art: imagens.capa, rotulo: labelOf(novena), onOpen: () => open({ kind: 'oracao', id }) }
  })
  return <PaintedTiles tiles={tiles} />
}
