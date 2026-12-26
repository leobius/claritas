import { useApp } from '../../app/context'
import type { Novena } from '../../novenas/types'
import { saintById } from '../../saints'
import { SaintFace } from '../saints/SaintFace'
import { Icon } from '../ui/Icon'

export function NovenaSaints({ novena: { santos = [] } }: { readonly novena: Novena }) {
  const { open } = useApp()
  const saints = santos.flatMap((id) => saintById(id) ?? [])
  if (saints.length === 0) return null
  return (
    <ul className="novena-saints">
      {saints.map((saint) => (
        <li key={saint.id}>
          <button type="button" className="saint-row" onClick={() => open({ kind: 'santo', id: saint.id })}>
            <SaintFace saint={saint} />
            <span className="saint-row-text">
              <strong>{saint.nome}</strong>
              <small>Conhecer a história</small>
            </span>
            <Icon name="avancar" />
          </button>
        </li>
      ))}
    </ul>
  )
}
