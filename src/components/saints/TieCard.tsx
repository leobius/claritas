import { saintById } from '../../saints'
import { TIE_LABEL } from '../../saints/encontros/address'
import type { SaintTie } from '../../saints/encontros/types'
import { Icon } from '../ui/Icon'
import { SaintFace } from './SaintFace'

interface Props {
  readonly tie: SaintTie
  readonly onOpen: (saintId: string) => void
}

export function TieCard({ tie, onOpen }: Props) {
  const saint = tie.id ? saintById(tie.id) : undefined
  if (!saint) {
    return (
      <div className="tie-card">
        <span className="tie-card-text">
          <small>{TIE_LABEL[tie.sentido]}</small>
          <strong>{tie.texto}</strong>
        </span>
      </div>
    )
  }
  return (
    <button type="button" className="tie-card" onClick={() => onOpen(saint.id)}>
      <SaintFace saint={saint} />
      <span className="tie-card-text">
        <small>{TIE_LABEL[tie.sentido]}</small>
        <strong>{tie.texto}</strong>
      </span>
      <Icon name="avancar" />
    </button>
  )
}
