import { useApp } from '../../app/context'
import { Icon } from '../ui/Icon'

export function WayTeaser() {
  const { open } = useApp()
  return (
    <button type="button" className="feature-card" onClick={() => open({ kind: 'via-sacra' })}>
      <span className="feature-ornament" aria-hidden="true">
        <Icon name="cruz" />
      </span>
      <span className="feature-text">
        <strong>Via-Sacra</strong>
        <small>As catorze estações do caminho da cruz</small>
      </span>
    </button>
  )
}
