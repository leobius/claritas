import type { Novena } from '../../novenas/types'
import { Timeline } from '../ui/Timeline'
import { NovenaPicture } from './NovenaPicture'

export function NovenaHistory({ novena: { historia, imagens } }: { readonly novena: Novena }) {
  return (
    <>
      <NovenaPicture image={imagens.cena} />
      <Timeline milestones={historia} />
    </>
  )
}
