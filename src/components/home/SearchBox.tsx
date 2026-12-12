import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { searchEntries, type SearchEntry } from '../../home/search'
import { buildSearchIndex } from '../../home/searchIndex'
import { Icon } from '../ui/Icon'

const KIND_LABEL: Readonly<Record<SearchEntry['kind'], string>> = { oracao: 'Oração', santo: 'Santo', missa: 'Missa' }

export function SearchBox() {
  const { open, selectTab } = useApp()
  const [query, setQuery] = useState('')
  const index = useMemo(() => buildSearchIndex(), [])
  const results = searchEntries(index, query)
  const go = (entry: SearchEntry) => {
    setQuery('')
    if (entry.kind === 'oracao') open({ kind: 'oracao', id: entry.id })
    else if (entry.kind === 'santo') open({ kind: 'santo', id: entry.id })
    else selectTab('missario')
  }
  return (
    <div className="search">
      <label className="search-field">
        <Icon name="busca" />
        <input type="search" value={query} placeholder="Buscar: terço, Missa, santos..." aria-label="Buscar orações, santos e partes da Missa" onChange={(e) => setQuery(e.target.value)} />
      </label>
      {query.trim().length > 1 && (
        <ul className="search-results card" aria-live="polite">
          {results.length === 0 && <li className="search-empty">Nada encontrado para “{query.trim()}”.</li>}
          {results.map((entry) => (
            <li key={`${entry.kind}-${entry.id}`}>
              <button type="button" className="search-result" onClick={() => go(entry)}>
                <span className="search-kind">{KIND_LABEL[entry.kind]}</span>
                <strong>{entry.title}</strong>
                <small>{entry.detail}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
