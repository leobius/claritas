import { faceOf, paintingOf } from '../../content/artLight'
import type { Saint } from '../../saints/types'
import { Icon } from '../ui/Icon'

export function SaintFace({ saint, className = 'saint-face' }: { readonly saint: Saint; readonly className?: string }) {
  const art = paintingOf(saint)
  return (
    <span className={className} aria-hidden="true">
      {art ? <img src={faceOf(art)} alt="" loading="lazy" decoding="async" /> : <Icon name="santos" />}
    </span>
  )
}
