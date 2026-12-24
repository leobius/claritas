import { useApp } from '../../app/context'
import { focusOf } from '../../content/artLight'
import { useRosaryStop } from '../rosary/useRosaryStop'
import { Icon } from '../ui/Icon'
import { HomeRow } from './HomeRow'

export function RosaryStopRow() {
  const { open, updateRosaryStop } = useApp()
  const stop = useRosaryStop()
  if (!stop) return null
  const { art, title } = stop
  return (
    <div className="home-row-group">
      <HomeRow
        media={art ? <img src={art.arquivo} alt="" style={{ objectPosition: focusOf(art) }} /> : <Icon name="terco" />}
        label="Continuar o terço"
        title={title}
        onClick={() => open({ kind: 'rezar-terco' })}
        end={null}
      />
      <button type="button" className="icon-button" aria-label="Tirar o terço de Hoje" onClick={() => updateRosaryStop(() => null)}>
        <Icon name="fechar" />
      </button>
    </div>
  )
}
