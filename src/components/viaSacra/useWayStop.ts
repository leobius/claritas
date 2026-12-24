import { useApp } from '../../app/context'
import { recentStop } from '../../storage/rosaryStop'
import { useNow } from '../rosary/useNow'
import { STATIONS } from '../../viaSacra/stations'
import { CLOSING_PLACE, wayOfTheCross } from '../../viaSacra/way'

export interface WayPlace {
  readonly isShort: boolean
  readonly passo: number
  readonly estacao: number
  readonly title: string
}

function titleOf(estacao: number): string {
  if (estacao === 0) return 'Começo da Via-Sacra'
  return estacao >= CLOSING_PLACE ? 'Fim da Via-Sacra' : `${estacao}ª estação: ${STATIONS[estacao - 1].titulo}`
}

export function useWayStop(): WayPlace | undefined {
  const { wayStop } = useApp()
  const now = useNow()
  const stop = recentStop(wayStop, Math.max(now, wayStop?.em ?? 0))
  if (!stop) return undefined
  const isShort = stop.conjunto === 'via-sacra-curta'
  const step = wayOfTheCross(isShort).passos[stop.passo]
  return step && { isShort, passo: stop.passo, estacao: step.estacao, title: titleOf(step.estacao) }
}
