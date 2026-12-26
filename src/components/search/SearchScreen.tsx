import { useDeferredValue, useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { useCloud } from '../../cloud/client'
import { useFollow } from '../../app/useFollow'
import { searchAll, SHOWN, type FoundGroup, type SearchItem } from '../../search'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { SearchField } from '../ui/SearchField'

const IDEAS = ['São José', 'Confissão', 'Fogueira', 'Medo', 'Água benta'] as const

function Results({ group, onPick }: { readonly group: FoundGroup; readonly onPick: (item: SearchItem) => void }) {
  const [isWhole, setWhole] = useState(false)
  const shown = isWhole ? group.itens : group.itens.slice(0, SHOWN)
  return (
    <section className="saints-block" aria-labelledby={`busca-${group.id}`}>
      <h2 id={`busca-${group.id}`}>{group.titulo}</h2>
      <ul className="compact-list is-brief">
        {shown.map((item) => (
          <li key={item.id}>
            <button type="button" className="compact-item" onClick={() => onPick(item)}>
              <span>
                <strong>{item.titulo}</strong>
                <small>{item.detalhe}</small>
              </span>
              <Icon name="avancar" />
            </button>
          </li>
        ))}
      </ul>
      {group.total > shown.length && (
        <button type="button" className="button secondary" onClick={() => setWhole(true)}>
          Ver os {group.total}
        </button>
      )}
    </section>
  )
}

function InTexts({ onPick }: { readonly onPick: (kind: 'biblia' | 'catecismo') => void }) {
  return (
    <section className="saints-block" aria-labelledby="busca-textos">
      <h2 id="busca-textos">Palavra por palavra</h2>
      <div className="button-row">
        <button type="button" className="button secondary" onClick={() => onPick('biblia')}>
          Na Bíblia
        </button>
        <button type="button" className="button secondary" onClick={() => onPick('catecismo')}>
          No Catecismo
        </button>
      </div>
    </section>
  )
}

export function SearchScreen({ text = '' }: { readonly text?: string }) {
  const { open } = useApp()
  const follow = useFollow()
  const [query, setQuery] = useState(text)
  const wanted = useDeferredValue(query)
  const hasCloud = useCloud().session.status !== 'desligada'
  const groups = useMemo(() => searchAll(wanted, { hasCloud }), [wanted, hasCloud])
  const isAsking = wanted.trim().length > 1
  const total = groups.reduce((sum, group) => sum + group.total, 0)
  return (
    <div className="page">
      <PageHeader showBack title="Buscar" />
      <SearchField value={query} onChange={setQuery} placeholder="Santo, oração, costume" focusOnOpen={text === ''} />
      <p className="only-heard" role="status">
        {isAsking && (total === 1 ? '1 resultado' : `${total} resultados`)}
      </p>
      {!isAsking && (
        <div className="group-chips" role="group" aria-label="Ideias de busca">
          {IDEAS.map((idea) => (
            <button key={idea} type="button" className="filter-chip" onClick={() => setQuery(idea)}>
              {idea}
            </button>
          ))}
        </div>
      )}
      {isAsking && total === 0 && <p className="card-text center-text">Nada encontrado para “{wanted.trim()}”. Tente outra palavra.</p>}
      {groups.map((group) => (
        <Results key={`${group.id}-${wanted}`} group={group} onPick={({ leva }) => follow(leva)} />
      ))}
      {isAsking && <InTexts onPick={(kind) => open({ kind, texto: query.trim() })} />}
    </div>
  )
}
