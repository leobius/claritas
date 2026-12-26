import type { CSSProperties } from 'react'
import { focusOf } from '../../content/artLight'
import type { Novena } from '../../novenas/types'
import '../../styles/novena.css'

interface Props {
  readonly novena: Novena
  readonly label: string
  readonly onOpen: () => void
}

export function NovenaCard({ novena: { id, titulo, imagens, cor }, label, onOpen }: Props) {
  return (
    <button type="button" className="novena-tile" data-id={id} style={{ '--novena': cor } as CSSProperties} onClick={onOpen}>
      <img src={imagens.capa.arquivo} alt="" loading="lazy" decoding="async" style={{ objectPosition: focusOf(imagens.capa) }} />
      <span>
        <small>{label}</small>
        <strong>{titulo}</strong>
      </span>
    </button>
  )
}
