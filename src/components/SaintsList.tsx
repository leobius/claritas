import { useState } from 'react'
import { useApp } from '../app/context'
import { groupByFeastMonth, groupLabel } from '../content/feastDate'
import { IMAGES } from '../content/images'
import { matchesQuery } from '../home/search'
import { SAINTS } from '../saints'
import type { Saint } from '../saints/types'
import { Icon } from './ui/Icon'
import { PageHeader } from './ui/PageHeader'
import { SearchField } from './ui/SearchField'

const fields = (saint: Saint) => [saint.nome, saint.subtitulo, saint.dataFesta, saint.padroeiro ?? '']

function SaintItem({ saint }: { readonly saint: Saint }) {
  const { open } = useApp()
  const art = IMAGES[saint.id] ?? IMAGES[saint.celebrationIds[0] ?? '']
  return (
    <li>
      <button type="button" className="list-item with-arrow" onClick={() => open({ kind: 'santo', id: saint.id })}>
        {art ? <img className="list-thumb" src={art.arquivo} alt="" loading="lazy" decoding="async" /> : <span className="list-thumb empty" />}
        <span>
          <strong>{saint.nome}</strong>
          <small>{saint.dataFesta} · {saint.subtitulo}</small>
        </span>
        <Icon name="avancar" />
      </button>
    </li>
  )
}

export function SaintsList() {
  const [query, setQuery] = useState('')
  const groups = groupByFeastMonth(SAINTS.filter((saint) => matchesQuery(fields(saint), query)), (saint) => saint.dataFesta)
  return (
    <div className="page">
      <PageHeader showBack eyebrow="A nuvem de testemunhas" title="Santos" intro="A vida, os milagres e os sinais que a tradição guardou, contados a partir das fontes mais antigas." />
      <SearchField value={query} onChange={setQuery} placeholder="Buscar por nome, data ou padroado" />
      {groups.length === 0 && <p className="card-text center-text">Nenhum santo encontrado para “{query.trim()}”.</p>}
      {groups.map(([month, saints]) => (
        <section key={month} className="month-group" aria-label={groupLabel(month)}>
          <h2 className="month-title">{groupLabel(month)}</h2>
          <ul className="list">
            {saints.map((saint) => (
              <SaintItem key={saint.id} saint={saint} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
