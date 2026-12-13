import type { Tab } from '../../navigation/routes'
import { Icon } from './Icon'

const TABS: readonly { readonly id: Tab; readonly label: string }[] = [
  { id: 'hoje', label: 'Hoje' },
  { id: 'calendario', label: 'Calendário' },
  { id: 'missario', label: 'Missário' },
  { id: 'oracoes', label: 'Orações' },
  { id: 'aprender', label: 'Aprender' },
]

interface Props {
  readonly active: Tab
  readonly onChange: (tab: Tab) => void
  readonly inert?: boolean
}

export function TabBar({ active, onChange, inert = false }: Props) {
  return (
    <nav className="tab-bar" aria-label="Seções" inert={inert}>
      <div className="tab-bar-inner">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={tab.id === active ? 'tab is-active' : 'tab'}
            aria-current={tab.id === active ? 'page' : undefined}
            onClick={() => onChange(tab.id)}
          >
            <Icon name={tab.id} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
