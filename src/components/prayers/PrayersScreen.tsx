import { useEffect, useRef, useState } from 'react'
import { useApp } from '../../app/context'
import { matchesQuery } from '../../home/search'
import { PRAYERS } from '../../prayers'
import type { PrayerCategory } from '../../prayers/types'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { SearchField } from '../ui/SearchField'
import { TileGrid, type Tile } from '../ui/TileGrid'
import { CATEGORY_INFO, CATEGORY_ORDER, groupPrayers } from './categories'
import { GuideSheet } from './GuideSheet'
import { GuidedPrayerTeaser } from './GuidedPrayerScreen'
import { NovenaList } from '../novenas/NovenaList'
import { MomentCard } from './MomentCard'
import { RosaryTeaser } from '../rosary/RosaryTeaser'
import { WayTeaser } from '../viaSacra/WayTeaser'

const CATEGORY_TILES: readonly Tile<PrayerCategory>[] = CATEGORY_ORDER.filter((id) => PRAYERS.some((p) => p.categoria === id)).map((id) => ({
  id,
  label: CATEGORY_INFO[id].short,
  icon: CATEGORY_INFO[id].icon,
}))

function categoryFor(parte: string | undefined): PrayerCategory {
  return CATEGORY_TILES.find((tile) => tile.id === parte)?.id ?? 'basicas'
}

export function PrayersScreen({ parte }: { readonly parte?: string }) {
  const { open } = useApp()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<PrayerCategory>(() => categoryFor(parte))
  const [guideOpen, setGuideOpen] = useState(false)
  const firstGroup = useRef<HTMLElement>(null)
  useEffect(() => {
    if (parte) firstGroup.current?.scrollIntoView({ block: 'start' })
  }, [parte])
  const isSearching = query.trim() !== ''
  const visible = PRAYERS.filter((p) => (isSearching || p.categoria === category) && matchesQuery([p.titulo, p.resumo, p.quando, ...(p.latim?.slice(0, 1) ?? [])], query))
  const groups = groupPrayers(visible)
  const chooseCategory = (next: PrayerCategory) => {
    setQuery('')
    setCategory(next)
  }
  const help = (
    <button type="button" className="glass-button" aria-label="Por que, como e quando rezar" onClick={() => setGuideOpen(true)}>
      <Icon name="ajuda" />
    </button>
  )
  return (
    <div className="page">
      <PageHeader title="Orações" action={help} />
      <MomentCard />
      <div className="duo">
        <RosaryTeaser />
        <GuidedPrayerTeaser />
        <WayTeaser />
      </div>
      <SearchField value={query} onChange={setQuery} placeholder="Buscar uma oração ou salmo" />
      <TileGrid label="Tipos de oração" tiles={CATEGORY_TILES} value={isSearching ? null : category} onChange={chooseCategory} className="category-grid" />
      {PRAYERS.length === 0 && <EmptyState icon="oracoes" title="Em preparação">As orações estão sendo preparadas.</EmptyState>}
      {PRAYERS.length > 0 && groups.length === 0 && <p className="card-text center-text">Nenhuma oração encontrada para “{query.trim()}”.</p>}
      {groups.map(([id, list], index) => (
        <section key={id} ref={index === 0 ? firstGroup : undefined} className="prayer-group" aria-labelledby={`cat-${id}`}>
          <h2 id={`cat-${id}`} className="group-title">{CATEGORY_INFO[id].label}</h2>
          <p className="group-intro">{CATEGORY_INFO[id].intro}</p>
          {id === 'novenas' && !isSearching ? <NovenaList /> : <ul className="compact-list">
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
          </ul>}
        </section>
      ))}
      <GuideSheet open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  )
}
