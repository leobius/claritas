import { licenseLink, type WordImage } from '../../glossary/images'

export function WordPicture({ image }: { readonly image: WordImage }) {
  const { src, largura, altura, alt, credito, fonte } = image
  const license = licenseLink(credito)
  return (
    <figure className="word-picture">
      <img src={src} width={largura} height={altura} alt={alt} decoding="async" />
      <figcaption className="art-caption">
        {credito}{' '}
        <a className="source-link" href={fonte} target="_blank" rel="noopener noreferrer">
          Ver a origem<span className="only-heard"> da imagem, abre no navegador</span>
        </a>
        {license && (
          <>
            {' · '}
            <a className="source-link" href={license} target="_blank" rel="noopener noreferrer">
              Ver a licença<span className="only-heard"> da imagem, abre no navegador</span>
            </a>
          </>
        )}
      </figcaption>
    </figure>
  )
}
