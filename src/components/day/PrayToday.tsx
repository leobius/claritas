import { useApp } from '../../app/context'
import type { PrayerSuggestion } from '../../content/types'
import { prayerById } from '../../prayers'
import { Icon } from '../ui/Icon'

export function PrayToday({ suggestions, showLabel = true }: { readonly suggestions: readonly PrayerSuggestion[]; readonly showLabel?: boolean }) {
  const { open } = useApp()
  const found = suggestions.flatMap((s) => {
    const prayer = prayerById(s.prayerId)
    return prayer ? [{ prayer, motivo: s.motivo }] : []
  })
  if (found.length === 0) return null
  return (
    <section className="pray-today" aria-label="Para rezar hoje">
      {showLabel && <p className="day-section-label">Para rezar hoje</p>}
      <ul>
        {found.map(({ prayer, motivo }) => (
          <li key={prayer.id}>
            <button type="button" className="pray-item" onClick={() => open({ kind: 'oracao', id: prayer.id })}>
              <span>
                <strong>{prayer.titulo}</strong>
                <small>{motivo}</small>
              </span>
              <Icon name="avancar" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
