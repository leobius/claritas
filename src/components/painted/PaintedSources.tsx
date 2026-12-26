import type { ArtImage } from '../../content/images'
import { ArtCredit } from '../ui/ArtCredit'
import { SourceText } from '../ui/SourceText'
import '../../styles/fold.css'
import '../../styles/painted.css'

interface Props {
  readonly sources: readonly string[]
  readonly arts: readonly ArtImage[]
}

export function PaintedSources({ sources, arts }: Props) {
  return (
    <details className="fold is-sources">
      <summary>{arts.length > 1 ? 'Fontes e pinturas' : 'Fontes e pintura'}</summary>
      <ul className="saint-sources">
        {sources.map((source) => (
          <li key={source}>
            <SourceText source={source} />
          </li>
        ))}
      </ul>
      {arts.map((art) => (
        <ArtCredit key={art.arquivo} art={art} />
      ))}
    </details>
  )
}
