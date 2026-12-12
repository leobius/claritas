import { useApp } from '../../app/context'
import { PRAYER_GUIDE, PRAYERS } from '../../prayers'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { CATEGORY_INFO, groupPrayers } from './categories'
import { PrayerGuide } from './PrayerGuide'
import { RosaryTeaser } from './RosaryTeaser'

export function PrayersScreen() {
  const { open } = useApp()
  const groups = groupPrayers(PRAYERS)
  return (
    <div className="page">
      <PageHeader
        eyebrow="Conversar com Deus"
        title="Orações"
        intro="Por que rezar, como, quando e por onde começar. Depois, as orações da Igreja com o texto e a explicação de cada uma."
      />
      <PrayerGuide sections={PRAYER_GUIDE} />
      <RosaryTeaser />
      {groups.length === 0 && (
        <EmptyState icon="oracoes" title="Em preparação">
          As orações, do Sinal da Cruz ao Rosário, com o texto em português e em latim, estão sendo preparadas.
        </EmptyState>
      )}
      {groups.map(([category, list]) => (
        <section key={category} className="prayer-group" aria-labelledby={`cat-${category}`}>
          <h2 id={`cat-${category}`} className="group-title">{CATEGORY_INFO[category].label}</h2>
          <p className="group-intro">{CATEGORY_INFO[category].intro}</p>
          <ul className="list">
            {list.map((prayer) => (
              <li key={prayer.id}>
                <button type="button" className="list-item with-arrow" onClick={() => open({ kind: 'oracao', id: prayer.id })}>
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
    </div>
  )
}
