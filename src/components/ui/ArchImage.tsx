import type { ArtImage } from '../../content/images'

interface Props {
  readonly art: ArtImage
  readonly className?: string
  readonly credit?: boolean
}

export function ArchImage({ art, className, credit = false }: Props) {
  return (
    <figure className={['arch', className].filter(Boolean).join(' ')}>
      <div className="arch-frame">
        <img src={art.arquivo} alt={art.titulo} style={{ objectPosition: art.posicao }} loading="lazy" />
      </div>
      {credit && (
        <figcaption className="art-caption">
          {art.titulo}, {art.autor} ({art.data}). {art.licenca}.
        </figcaption>
      )}
    </figure>
  )
}
