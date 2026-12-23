import type { ArtImage } from '../../content/images'

export function ArtCredit({ art, className = 'art-caption' }: { readonly art: ArtImage; readonly className?: string }) {
  return (
    <p className={className}>
      {art.titulo}, {art.autor} ({art.data}). {art.licenca}.{' '}
      <a className="source-link" href={art.fonte} target="_blank" rel="noopener noreferrer">
        Ver a origem<span className="only-heard"> da pintura, abre no navegador</span>
      </a>
    </p>
  )
}
