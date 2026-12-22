import { useApp } from '../../app/context'
import { Icon } from './Icon'

export function MenuButton() {
  const { openMenu } = useApp()
  return (
    <button type="button" className="glass-button menu-button" aria-label="Abrir o menu" onClick={openMenu}>
      <Icon name="menu" />
    </button>
  )
}
