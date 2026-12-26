import { useApp } from '../../app/context'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { WEEKDAY_NAMES } from '../../liturgy/titles'
import { placeOf } from '../../livingRosary/places'
import { ROSARY_MYSTERIES } from '../../prayers'
import type { RosaryMysterySet } from '../../prayers/types'
import { HomeRow } from '../home/HomeRow'
import { Icon } from '../ui/Icon'
import { useRosaryMinutes } from './useRosaryMinutes'

function MysterySet({ set, isToday }: { readonly set: RosaryMysterySet; readonly isToday: boolean }) {
  const { open } = useApp()
  const minutesOf = useRosaryMinutes()
  const days = set.dias.map((d) => WEEKDAY_NAMES[d].replace('-feira', '')).join(', ')
  return (
    <details className={isToday ? 'mystery-set is-today' : 'mystery-set'}>
      <summary>
        <span>
          <strong>{set.nome}</strong>
          <small>{days}</small>
        </span>
        {isToday && <span className="today-badge">Hoje</span>}
      </summary>
      <button type="button" className="button primary is-double" onClick={() => open({ kind: 'rezar-terco', conjunto: set.id })}>
        Rezar estes cinco mistérios
        <small>cerca de {minutesOf(set, rosaryWalk(set))} minutos</small>
      </button>
      <ol className="mysteries">
        {set.misterios.map((mystery, index) => (
          <li key={mystery.titulo}>
            <strong>{mystery.titulo}</strong>
            <small className="reference">{mystery.referencia}</small>
            <p>{mystery.meditacao}</p>
            <button type="button" className="button secondary" onClick={() => open({ kind: 'rezar-misterio', lugar: placeOf(set.id, index)?.lugar ?? 1 })}>
              Rezar este mistério
            </button>
          </li>
        ))}
      </ol>
    </details>
  )
}

export function WholeRosary({ todayId }: { readonly todayId?: string }) {
  const { open } = useApp()
  return (
    <section className="saints-block">
      <h2>O Rosário inteiro</h2>
      <p className="path-note">São os quatro terços abaixo, seguidos ou ao longo do dia. Você também pode escolher só os mistérios que quer meditar.</p>
      <div className="mystery-sets">
        {ROSARY_MYSTERIES.map((set) => (
          <MysterySet key={set.id} set={set} isToday={set.id === todayId} />
        ))}
      </div>
      <HomeRow media={<Icon name="estrela" />} label="Vinte pessoas, um mistério cada uma" title="Rosário Vivo" onClick={() => open({ kind: 'rosario-vivo' })} />
    </section>
  )
}
