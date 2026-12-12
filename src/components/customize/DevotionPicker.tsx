import { useApp } from '../../app/context'
import { DEVOTION_OPTIONS } from '../../content/devotions'
import { setDevotion } from '../../storage/preferences'
import { Icon } from '../ui/Icon'

export function DevotionPicker() {
  const { prefs, updatePrefs } = useApp()
  return (
    <ul className="devotion-grid" aria-label="Santos e festas">
      {DEVOTION_OPTIONS.map((option) => {
        const selected = prefs.devotionId === option.id
        return (
          <li key={option.id}>
            <button
              type="button"
              className={selected ? 'devotion-option is-selected' : 'devotion-option'}
              aria-pressed={selected}
              onClick={() => updatePrefs((p) => setDevotion(p, selected ? null : option.id))}
            >
              <span className="devotion-thumb">
                {option.arte ? <img src={option.arte.arquivo} alt="" style={{ objectPosition: option.arte.posicao }} loading="lazy" /> : <Icon name="cruz" />}
                {selected && (
                  <span className="devotion-check">
                    <Icon name="check" />
                  </span>
                )}
              </span>
              <span className="devotion-name">{option.nome}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
