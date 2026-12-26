import { useApp } from '../../app/context'
import { nextSeason } from '../../novenas/season'
import { seasonSpan } from '../../novenas/seasonText'
import { openedDays, type NovenaState } from '../../novenas/state'
import type { Novena } from '../../novenas/types'
import { prayerById } from '../../prayers'
import { PaintedCover } from '../painted/PaintedCover'
import { savedTypeOf } from '../prayers/categories'
import { SaveButton } from '../ui/SaveButton'
import { NovenaActions } from './NovenaActions'
import { NovenaGarland } from './NovenaGarland'

interface Props {
  readonly novena: Novena
  readonly state: NovenaState
  readonly startDate?: string
}

export function NovenaCover({ novena, state, startDate }: Props) {
  const { todayKey } = useApp()
  const { titulo, gancho, imagens, simbolo, dias } = novena
  const season = nextSeason(novena, todayKey)
  const prayer = prayerById(novena.id)
  return (
    <PaintedCover
      art={imagens.capa}
      label={seasonSpan(novena, season)}
      title={titulo}
      hook={gancho}
      tools={prayer && <SaveButton type={savedTypeOf(prayer)} id={novena.id} compact />}
    >
      <NovenaGarland symbol={simbolo} length={dias} opened={openedDays(state, dias)} today={state.tipo === 'hoje' ? state.dia : null} />
      <NovenaActions novena={novena} state={state} season={season} startDate={startDate} />
    </PaintedCover>
  )
}
