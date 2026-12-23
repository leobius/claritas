import { focusOf, paintingOf } from '../../content/artLight'
import { coverOf } from '../../saints/encontros'
import type { Saint } from '../../saints/types'
import { RoseWindow } from '../ui/RoseWindow'

interface Props {
  readonly saint: Saint
  readonly describe?: boolean
  readonly headroom?: number
}

export function SaintArt({ saint, describe = false, headroom = 0 }: Props) {
  const art = paintingOf(saint)
  if (!art) {
    const color = coverOf(saint.id)?.grupos.includes('martires') ? 'vermelho' : 'branco'
    return (
      <span className="saint-rose">
        <RoseWindow seed={saint.id} color={color} />
      </span>
    )
  }
  return <img src={art.arquivo} alt={describe ? art.titulo : ''} style={{ objectPosition: focusOf(art, headroom) }} decoding="async" />
}
