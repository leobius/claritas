export type Tab = 'calendario' | 'missario' | 'aprender' | 'oracoes' | 'santos'

const TABS: readonly { readonly id: Tab; readonly label: string }[] = [
  { id: 'calendario', label: 'Calendário' },
  { id: 'missario', label: 'Missário' },
  { id: 'aprender', label: 'Aprender' },
  { id: 'oracoes', label: 'Orações' },
  { id: 'santos', label: 'Santos' },
]

interface Props {
  readonly active: Tab
  readonly onChange: (tab: Tab) => void
}

export function TabBar({ active, onChange }: Props) {
  return (
    <nav className="tab-bar" aria-label="Seções">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={tab.id === active ? 'tab is-active' : 'tab'}
          aria-current={tab.id === active ? 'page' : undefined}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
