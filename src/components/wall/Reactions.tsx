import { useState } from 'react'
import type { Intention } from '../../cloud/contract'
import { shortPrayerFor } from '../../wall/texts'
import { Icon } from '../ui/Icon'
import { useReact } from './useWall'

function Moment({ id }: { readonly id: string }) {
  const { texto, origem } = shortPrayerFor(id)
  return (
    <div className="wall-moment">
      <p>{texto}</p>
      <small>{origem}</small>
    </div>
  )
}

interface Props {
  readonly intention: Intention
  readonly owner: string
}

export function Reactions({ intention: { id, minhas }, owner }: Props) {
  const react = useReact(owner, id)
  const [isPraying, setIsPraying] = useState(false)
  const hasPrayed = minhas.includes('rezei')
  const hasHeart = minhas.includes('coracao')
  const pray = () => {
    react('rezei', !hasPrayed)
    setIsPraying(!hasPrayed)
  }
  return (
    <>
      <div role="status">{isPraying && <Moment id={id} />}</div>
      <div className="wall-reactions">
        <button type="button" className="wall-round wall-heart" aria-label="Mandar um coração" aria-pressed={hasHeart} onClick={() => react('coracao', !hasHeart)}>
          <Icon name="coracao" />
        </button>
        <button type="button" className="wall-pray" data-done={hasPrayed || undefined} aria-label={hasPrayed ? 'Você rezou. Toque para desfazer' : undefined} onClick={pray}>
          <Icon name="maos" />
          {hasPrayed ? 'Você rezou' : 'Rezei por você'}
        </button>
      </div>
    </>
  )
}
