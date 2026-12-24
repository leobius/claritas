import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import type { LiturgicalDay } from '../../liturgy/types'
import { stationArt } from '../../viaSacra/art'
import { isWayDay } from '../../viaSacra/day'
import { HomeRow } from '../home/HomeRow'
import { useWayStop } from './useWayStop'

const COVER = 5

export function WayRow({ day }: { readonly day: LiturgicalDay }) {
  const { open, todayKey } = useApp()
  const stop = useWayStop()
  if (!stop && !isWayDay(todayKey, day)) return null
  const art = stationArt(stop?.estacao ?? COVER)
  return (
    <HomeRow
      media={<img src={art.arquivo} alt="" style={{ objectPosition: focusOf(art) }} />}
      label={stop ? 'Continuar a Via-Sacra' : 'Sexta-feira, dia de Via-Sacra'}
      title={stop ? stop.title : 'O caminho da cruz'}
      onClick={() => open(stop ? { kind: 'rezar-via-sacra', curta: stop.isShort } : { kind: 'via-sacra' })}
    />
  )
}
