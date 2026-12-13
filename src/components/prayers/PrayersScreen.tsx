import { useState } from 'react'
import { useApp } from '../../app/context'
import { matchesQuery } from '../../home/search'
import { PRAYERS } from '../../prayers'
import type { PrayerCategory } from '../../prayers/types'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { SearchField } from '../ui/SearchField'
import { CATEGORY_INFO, CATEGORY_ORDER, groupPrayers } from './categories'
import { GuideSheet } from './GuideSheet'
import { GuidedPrayerTeaser } from './GuidedPrayerScreen'
import { RosaryTeaser } from './RosaryTeaser'

type Filter = PrayerCategory | 'todas'

function CategoryChips({ value, onChange }: { readonly value: Filter; readonly onChange: (f: Filter) => void }) {
  const present = CATEGORY_ORDER.filter((c) => PRAYERS.some((p) => p.categoria === c))
  const options: readonly Filter[] = ['todas', ...present]
  return (
    <div className="filter-chips" role="group" aria-label="Categorias">
      {options.map((option) => (
        <button key={option} type="button" className={option === value ? 'filter-chip is-active' : 'filter-chip'} aria-pressed={option === value} onClick={() => onChange(option)}>
          {option === 'todas' ? 'Todas' : CATEGORY_INFO[option].short}
        </button>
      ))}
    </div>
  )
}

export function PrayersScreen() {
  const { open } = useApp()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('todas')
  const [guideOpen, setGuideOpen] = useState(false)
  const visible = PRAYERS.filter((p) => (filter === 'todas' || p.categoria === filter) && matchesQuery([p.titulo, p.resumo, p.quando, ...(p.latim?.slice(0, 1) ?? [])], query))
  const groups = groupPrayers(visible)
  const help = (
    <button type="button" className="icon-button" aria-label="Por que, como e quando rezar" onClick={() => setGuideOpen(true)}>
      <Icon name="ajuda" />
    </button>
  )
  return (
    <div className="page">
      <PageHeader eyebrow="Conversar com Deus" title="Orações" action={help} />
      <RosaryTeaser />
      <GuidedPrayerTeaser />
      <SearchField value={query} onChange={setQuery} placeholder="Buscar uma oração ou salmo" />
      <CategoryChips value={filter} onChange={setFilter} />
      {PRAYERS.length === 0 && <EmptyState icon="oracoes" title="Em preparação">As orações estão sendo preparadas.</EmptyState>}
      {PRAYERS.length > 0 && groups.length === 0 && <p className="card-text center-text">Nenhuma oração encontrada para “{query.trim()}”.</p>}
      {groups.map(([category, list]) => (
        <section key={category} className="prayer-group" aria-labelledby={`cat-${category}`}>
          <h2 id={`cat-${category}`} className="group-title">{CATEGORY_INFO[category].label}</h2>
          <ul className="compact-list">
            {list.map((prayer) => (
              <li key={prayer.id}>
                <button type="button" className="compact-item" onClick={() => open({ kind: 'oracao', id: prayer.id })}>
                  <span>
                    <strong>{prayer.titulo}</strong>
                    <small>{prayer.resumo}</small>
                  </span>
                  <Icon name="avancar" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <GuideSheet open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  )
}
