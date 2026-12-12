import { useApp } from '../../app/context'
import { isSaved, type SavedType } from '../../storage/saved'
import { Icon } from './Icon'

interface Props {
  readonly type: SavedType
  readonly id: string
  readonly compact?: boolean
}

export function SaveButton({ type, id, compact = false }: Props) {
  const { saved, toggleSaved } = useApp()
  const active = isSaved(saved, type, id)
  const label = active ? 'Remover dos salvos' : 'Salvar'
  return (
    <button
      type="button"
      className={['save-button', active ? 'is-saved' : '', compact ? 'is-compact' : ''].join(' ')}
      aria-pressed={active}
      aria-label={compact ? label : undefined}
      onClick={() => toggleSaved(type, id)}
    >
      <Icon name={active ? 'salvosCheio' : 'salvos'} />
      {!compact && <span>{active ? 'Salvo' : 'Salvar'}</span>}
    </button>
  )
}
