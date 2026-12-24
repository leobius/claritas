import { useApp } from '../../app/context'
import { placeOf } from '../../livingRosary/places'
import { fromIsoKey } from '../../liturgy/dates'
import { WEEKDAY_NAMES } from '../../liturgy/titles'
import { mysteriesForWeekday, ROSARY_MYSTERIES, ROSARY_STEPS } from '../../prayers'
import type { RosaryMysterySet } from '../../prayers/types'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { StartRosary } from './StartRosary'

function MysterySet({ set, isToday }: { readonly set: RosaryMysterySet; readonly isToday: boolean }) {
  const { open } = useApp()
  const days = set.dias.map((d) => WEEKDAY_NAMES[d].replace('-feira', '')).join(', ')
  return (
    <details className={isToday ? 'mystery-set is-today' : 'mystery-set'} open={isToday}>
      <summary>
        <span>
          <strong>{set.nome}</strong>
          <small>{days}</small>
        </span>
        {isToday && <span className="today-badge">Hoje</span>}
      </summary>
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

export function RosaryScreen() {
  const { todayKey } = useApp()
  const today = mysteriesForWeekday(fromIsoKey(todayKey).getUTCDay())
  const empty = ROSARY_STEPS.length === 0 && ROSARY_MYSTERIES.length === 0
  return (
    <div className="page">
      <PageHeader showBack eyebrow="Com Nossa Senhora" title="Rezar o terço" intro="Cinquenta Ave-Marias meditando a vida de Jesus com os olhos de Maria. Cada dia da semana tem os seus mistérios." />
      {empty && <EmptyState icon="oracoes" title="Em preparação">O passo a passo do terço e os mistérios de cada dia estão sendo preparados.</EmptyState>}
      {today && <StartRosary set={today} mystery={fromIsoKey(todayKey).getUTCDate() % today.misterios.length} />}
      {ROSARY_STEPS.length > 0 && (
        <section className="panel">
          <h2 className="panel-title">Passo a passo</h2>
          <ol className="steps">
            {ROSARY_STEPS.map((step) => (
              <li key={step.slice(0, 40)}>{step}</li>
            ))}
          </ol>
        </section>
      )}
      {ROSARY_MYSTERIES.length > 0 && (
        <section className="mystery-sets" aria-label="Mistérios">
          {ROSARY_MYSTERIES.map((set) => (
            <MysterySet key={set.id} set={set} isToday={set.id === today?.id} />
          ))}
        </section>
      )}
    </div>
  )
}
