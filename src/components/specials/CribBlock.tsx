import { useState } from 'react'
import { useApp } from '../../app/context'
import { useClockValue } from '../../app/useClockValue'
import type { ActiveSpecial } from '../../specials'
import { canChildArrive, CHILD, cribKey } from '../../specials/crib'
import type { SpecialBlock } from '../../specials/types'
import { loadGestures, persistGestures, toggleGesture } from '../../storage/specialGestures'
import { usePersisted } from '../../storage/usePersisted'
import { Icon } from '../ui/Icon'
import { CribScene } from './CribScene'

const HOLY_FAMILY = 'familia'
const readHour = () => new Date().getHours()

interface GestureProps {
  readonly titulo: string
  readonly texto: string
  readonly done: boolean
  readonly locked?: boolean
  readonly onToggle: () => void
}

function Gesture({ titulo, texto, done, locked = false, onToggle }: GestureProps) {
  return (
    <button type="button" className={done ? 'gesture-card is-done' : 'gesture-card'} aria-pressed={done} disabled={locked} onClick={onToggle}>
      <span className="gesture-mark" aria-hidden="true">
        {done && <Icon name="check" />}
      </span>
      <span>
        <strong>{titulo}</strong>
        <small>{texto}</small>
      </span>
    </button>
  )
}

interface Props {
  readonly block: Extract<SpecialBlock, { tipo: 'presepio' }>
  readonly active: ActiveSpecial
}

export function CribBlock({ block, active }: Props) {
  const { todayKey } = useApp()
  const hour = useClockValue(readHour)
  const [gestures, updateGestures, isUnsaved] = usePersisted(loadGestures, persistGestures)
  const [news, setNews] = useState('')
  const key = cribKey(active)
  const done = new Set(gestures[key] ?? [])
  const holyNight = canChildArrive(block.meninoEm(active.ano), todayKey, hour)
  const childArrived = holyNight && done.has(CHILD)
  const here = childArrived ? new Set([...done, HOLY_FAMILY]) : done
  const toggle = (id: string, arrived: string) => {
    setNews(done.has(id) ? '' : arrived)
    updateGestures((current) => toggleGesture(current, key, id))
  }
  return (
    <section className="panel crib" aria-labelledby="crib-title">
      <div className="crib-stage">
        <CribScene here={here} childArrived={childArrived} magi={todayKey >= block.reisEm(active.ano)} />
        <p className="crib-news" role="status">{news && <span key={news}>{news}</span>}</p>
      </div>
      <h2 id="crib-title" className="panel-heading">{block.titulo}</h2>
      <p className="special-text">{block.texto}</p>
      {isUnsaved && <p className="special-hint" role="alert">Não foi possível salvar neste aparelho.</p>}
      <div className="gesture-grid">
        {block.gestos.map((gesture) => (
          <Gesture key={gesture.id} titulo={gesture.titulo} texto={gesture.texto} done={done.has(gesture.id)} onToggle={() => toggle(gesture.id, gesture.chegou)} />
        ))}
        <Gesture
          titulo="Colocar o Menino na manjedoura"
          texto={holyNight ? 'Reze um instante diante dele. É por isso que tudo foi preparado.' : 'Ele chega na noite do dia 24. A manjedoura espera vazia, e nós também.'}
          done={childArrived}
          locked={!holyNight}
          onToggle={() => toggle(CHILD, 'O Menino nasceu. Vinde, adoremos!')}
        />
      </div>
    </section>
  )
}
