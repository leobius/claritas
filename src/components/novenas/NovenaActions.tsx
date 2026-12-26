import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { isoKey } from '../../liturgy/dates'
import { dateAhead } from '../../liturgy/labels'
import { novenaGuide } from '../../novenas/guide'
import { ordinalOf } from '../../novenas/ordinal'
import { firstDayFor, type NextSeason } from '../../novenas/season'
import { isSoon } from '../../novenas/seasonText'
import { stateLine, type NovenaState } from '../../novenas/state'
import type { Novena } from '../../novenas/types'
import { scriptMinutes } from '../../rosary/script'
import { useShareText } from '../../share/useShareText'
import { messageFor } from '../../together/messages'

interface Props {
  readonly novena: Novena
  readonly state: NovenaState
  readonly season: NextSeason
  readonly startDate?: string
}

function startLabel({ tipo }: NovenaState, seasonDay: number | null): string {
  if (tipo === 'concluida') return 'Rezar de novo'
  if (seasonDay && seasonDay > 1) return `Entrar no ${ordinalOf(seasonDay)} dia`
  return tipo === 'marcada' ? 'Começar já' : 'Começar hoje'
}

export function NovenaActions({ novena, state, season, startDate }: Props) {
  const { startNovena, open, prefs, todayKey } = useApp()
  const { message, send } = useShareText()
  const { id, dias, soNaEpoca } = novena
  const minutes = useMemo(() => scriptMinutes(novenaGuide(novena, 1), prefs.rosaryPace), [novena, prefs.rosaryPace])
  const pray = () => open({ kind: 'rezar-novena', id })
  const isJoining = Boolean(soNaEpoca && season.dia)
  const isOutOfTime = Boolean(soNaEpoca && !season.dia)
  const canSchedule = state.tipo === 'parada' && (isOutOfTime || isSoon(season))
  const start = () => {
    startNovena(id, firstDayFor(novena, todayKey))
    pray()
  }
  const line = stateLine(state, dias)
  const invite = () => void send('Chamar para a novena', messageFor({ tipo: 'novena', novena: id, inicio: startDate ?? todayKey, de: prefs.name }, { todayKey }))
  return (
    <div className="novena-actions">
      {line && (
        <p className="novena-now" role="status">
          {line}
        </p>
      )}
      {state.tipo === 'hoje' && (
        <button type="button" className={state.rezada ? 'button secondary big' : 'button primary big'} onClick={pray}>
          {state.rezada ? 'Rezar outra vez' : `Rezar o ${ordinalOf(state.dia)} dia`}
        </button>
      )}
      {state.tipo !== 'hoje' && !isOutOfTime && (
        <button type="button" className="button primary big" onClick={start}>
          {startLabel(state, isJoining ? season.dia : null)}
        </button>
      )}
      {canSchedule && (
        <button type="button" className={isOutOfTime ? 'button primary big' : 'button secondary'} onClick={() => startNovena(id, isoKey(season.inicio))}>
          {isOutOfTime ? 'Marcar para' : 'Começar em'} {dateAhead(season.inicio, todayKey)}
        </button>
      )}
      {(state.tipo === 'hoje' || state.tipo === 'marcada') && (
        <button type="button" className="button secondary" onClick={invite}>
          Chamar alguém para rezar junto
        </button>
      )}
      <p className="novena-length">
        {minutes === 1 ? 'Um minuto por dia.' : `Cerca de ${minutes} minutos por dia.`} {state.tipo === 'parada' && !soNaEpoca && 'Vale em qualquer época do ano.'}
      </p>
      <p className="summary-note" role="status">
        {message}
      </p>
    </div>
  )
}
