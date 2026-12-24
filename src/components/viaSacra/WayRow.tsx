import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import { stationArt } from '../../viaSacra/art'
import { isWayDay } from '../../viaSacra/day'
import { HomeRow } from '../home/HomeRow'
import { Icon } from '../ui/Icon'
import { useWayStop } from './useWayStop'

const COVER = 5

function StationImage({ station }: { readonly station: number }) {
  const art = stationArt(station)
  return <img src={art.arquivo} alt="" style={{ objectPosition: focusOf(art) }} />
}

export function WayRow() {
  const { open, todayKey, updateWayStop } = useApp()
  const stop = useWayStop()
  if (!stop) {
    if (!isWayDay(todayKey)) return null
    return <HomeRow media={<StationImage station={COVER} />} label="Sexta-feira, dia de Via-Sacra" title="O caminho da cruz" onClick={() => open({ kind: 'via-sacra' })} />
  }
  return (
    <div className="home-row-group">
      <HomeRow media={<StationImage station={stop.estacao} />} label="Continuar a Via-Sacra" title={stop.title} onClick={() => open({ kind: 'rezar-via-sacra', curta: stop.isShort })} end={null} />
      <button type="button" className="icon-button" aria-label="Tirar a Via-Sacra de Hoje" onClick={() => updateWayStop(() => null)}>
        <Icon name="fechar" />
      </button>
    </div>
  )
}
