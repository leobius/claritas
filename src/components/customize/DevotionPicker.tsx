import { useState } from 'react'
import { useApp } from '../../app/context'
import { faceOf } from '../../content/artLight'
import { DEVOTION_OPTIONS, devotionSearchFields, type DevotionOption } from '../../content/devotions'
import { groupByFeastMonth, groupLabel } from '../../content/feastDate'
import { matchesQuery } from '../../home/search'
import { setDevotion } from '../../storage/preferences'
import { Icon } from '../ui/Icon'
import { SearchField } from '../ui/SearchField'

function Option({ option }: { readonly option: DevotionOption }) {
  const { prefs, updatePrefs } = useApp()
  const selected = prefs.devotionId === option.id
  return (
    <li>
      <button
        type="button"
        className={selected ? 'devotion-option is-selected' : 'devotion-option'}
        aria-pressed={selected}
        onClick={() => updatePrefs((p) => setDevotion(p, selected ? null : option.id))}
      >
        <span className="devotion-thumb">
          {option.arte ? <img src={faceOf(option.arte)} alt="" loading="lazy" decoding="async" /> : <Icon name="cruz" />}
          {selected && (
            <span className="devotion-check">
              <Icon name="check" />
            </span>
          )}
        </span>
        <span className="devotion-name">{option.nome}</span>
        <span className="devotion-date">{option.dataFesta}</span>
      </button>
    </li>
  )
}

export function DevotionPicker() {
  const [query, setQuery] = useState('')
  const found = DEVOTION_OPTIONS.filter((option) => matchesQuery(devotionSearchFields(option), query))
  const groups = groupByFeastMonth(found, (option) => option.dataFesta)
  return (
    <div className="devotion-picker">
      <SearchField value={query} onChange={setQuery} placeholder="Buscar por nome, data ou padroado" />
      {groups.length === 0 && <p className="card-text">Nenhum santo encontrado para “{query.trim()}”.</p>}
      {groups.map(([month, options]) => (
        <section key={month} className="month-group" aria-label={groupLabel(month)}>
          <h2 className="month-title">{groupLabel(month)}</h2>
          <ul className="devotion-grid">
            {options.map((option) => (
              <Option key={option.id} option={option} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
