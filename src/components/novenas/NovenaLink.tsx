import { focusOf } from '../../content/artLight'
import { novenaDays } from '../../novenas/length'
import type { Novena } from '../../novenas/types'
import { Icon } from '../ui/Icon'

interface Props {
  readonly novena: Novena
  readonly onOpen: () => void
}

export function NovenaLink({ novena: { id, titulo, imagens }, onOpen }: Props) {
  return (
    <button type="button" className="tie-card" onClick={onOpen}>
      <span className="saint-face" aria-hidden="true">
        <img src={imagens.simbolo.arquivo} alt="" loading="lazy" decoding="async" style={{ objectPosition: focusOf(imagens.simbolo) }} />
      </span>
      <span className="tie-card-text">
        <small>Rezar por {novenaDays(id)}</small>
        <strong>{titulo}</strong>
      </span>
      <Icon name="avancar" />
    </button>
  )
}
