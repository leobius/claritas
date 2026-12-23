import { useDeferredValue, useMemo, useState } from 'react'
import { groupByFeastMonth, groupLabel } from '../../content/feastDate'
import { matchesQuery } from '../../home/search'
import { SAINTS } from '../../saints'
import { coverOf } from '../../saints/encontros'
import { GROUP_LABELS } from '../../saints/encontros/groups'
import type { SaintGroupId } from '../../saints/encontros/types'
import type { Saint } from '../../saints/types'
import { PageHeader } from '../ui/PageHeader'
import { SearchField } from '../ui/SearchField'
import { SaintRow } from './SaintRow'

function fieldsOf(saint: Saint): readonly string[] {
  const cover = coverOf(saint.id)
  const facts = cover ? [cover.gancho, cover.virada, cover.onde, ...cover.marcas, ...[...cover.situacoes, ...cover.jeitos].map((fact) => fact.fato)] : []
  return [saint.nome, saint.subtitulo, saint.dataFesta, saint.padroeiro ?? '', ...facts]
}

const SEARCHABLE = SAINTS.map((saint) => ({ saint, fields: fieldsOf(saint) }))

function find(query: string, group: SaintGroupId | null): readonly Saint[] {
  return SEARCHABLE.filter(({ saint, fields }) => matchesQuery(fields, query) && (!group || coverOf(saint.id)?.grupos.includes(group))).map(({ saint }) => saint)
}

export function SaintsList() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<SaintGroupId | null>(null)
  const wanted = useDeferredValue(query)
  const months = useMemo(() => groupByFeastMonth(find(wanted, group), (saint) => saint.dataFesta), [wanted, group])
  const isFiltered = wanted.trim() !== '' || group !== null
  const count = months.reduce((sum, [, saints]) => sum + saints.length, 0)
  return (
    <div className="page">
      <PageHeader showBack title="Todos os santos" />
      <SearchField value={query} onChange={setQuery} placeholder="Nome, dia ou uma palavra" />
      <div className="group-chips" role="group" aria-label="Mostrar só">
        {GROUP_LABELS.map(({ id, label }) => (
          <button key={id} type="button" className="filter-chip" aria-pressed={group === id} onClick={() => setGroup(group === id ? null : id)}>
            {label}
          </button>
        ))}
      </div>
      <p className="only-heard" role="status">
        {isFiltered && (count === 1 ? '1 santo' : `${count} santos`)}
      </p>
      {months.length === 0 && <p className="card-text center-text">Ninguém encontrado para “{query.trim()}”. Tente outra palavra.</p>}
      {months.map(([month, saints]) => (
        <section key={month} className="month-group" aria-labelledby={`mes-${month}`}>
          <h2 id={`mes-${month}`} className="month-title">{groupLabel(month)}</h2>
          <ul className="saint-rows">
            {saints.map((saint) => (
              <SaintRow key={saint.id} saint={saint} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
