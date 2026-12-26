import '../../styles/animations.css'
import { chantBySlug } from '../../chants/catalog'
import { lyricsFor } from '../../chants/lyrics'
import type { ChantLyrics } from '../../chants/lyrics/types'
import type { Chant } from '../../chants/types'
import { PageHeader } from '../ui/PageHeader'
import { ChantPlayButton } from './ChantPlayButton'

function Lyrics({ lyrics }: { readonly lyrics: ChantLyrics }) {
  return (
    <>
      <section className="chant-word">
        <h2 lang="la">{lyrics.palavra.latim}</h2>
        <p>{lyrics.palavra.sentido}</p>
      </section>
      {lyrics.nota && <p className="path-note">{lyrics.nota}</p>}
      <div className="chant-verses">
        {lyrics.estrofes.map((verse, part) => (
          <div key={`${part}-${verse[0].la}`} className="chant-verse">
            {verse.map((line, position) => (
              <p key={`${position}-${line.la}`}>
                <span lang="la">{line.la}</span>
                <span>{line.pt}</span>
              </p>
            ))}
          </div>
        ))}
      </div>
    </>
  )
}

function Credits({ chant, lyrics }: { readonly chant: Chant; readonly lyrics?: ChantLyrics }) {
  return (
    <details className="path-sources">
      <summary>Fontes</summary>
      <ul>
        <li>
          Gravação: {chant.interprete} · {chant.licenca} ·{' '}
          <a className="source-link" href={chant.fonte} target="_blank" rel="noopener noreferrer">
            ver a origem
          </a>
          . O começo e o fim foram cortados, e o volume, igualado.
        </li>
        {lyrics && <li>Letra: {lyrics.fonte}</li>}
      </ul>
    </details>
  )
}

export function ChantScreen({ slug }: { readonly slug: string }) {
  const chant = chantBySlug(slug)
  if (!chant) throw new Error(`Canto não encontrado: ${slug}`)
  const lyrics = lyricsFor(slug)
  return (
    <article className="page chant-page">
      <PageHeader showBack eyebrow={chant.tema} title={chant.titulo} intro={chant.sobre} action={<ChantPlayButton chant={chant} />} />
      {lyrics && <Lyrics lyrics={lyrics} />}
      <Credits chant={chant} lyrics={lyrics} />
    </article>
  )
}
