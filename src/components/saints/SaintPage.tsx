import { Suspense, use, type ReactNode } from 'react'
import { useApp } from '../../app/context'
import { lightOf, paintingOf } from '../../content/artLight'
import { coverOf, loadStories } from '../../saints/encontros'
import { novenaOfSaint } from '../../novenas'
import { novenaDays } from '../../novenas/length'
import { storyTrack } from '../../saints/storyAudio'
import type { Saint } from '../../saints/types'
import { ArtCredit } from '../ui/ArtCredit'
import { SourceText } from '../ui/SourceText'
import { NovenaCard } from '../novenas/NovenaCard'
import { SaintCover } from './SaintCover'
import { StoryButton } from './StoryButton'
import { TieCard } from './TieCard'

function Section({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section className="saint-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Story({ saint }: { readonly saint: Saint }) {
  const track = storyTrack(saint)
  return (
    <>
      <Section title="A vida inteira">
        {track && <StoryButton track={track} />}
        {saint.historia.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </Section>
      {saint.milagres.length > 0 && (
        <Section title="Milagres e sinais">
          {saint.milagres.map((miracle) => (
            <div key={miracle.titulo} className="miracle">
              <h3>{miracle.titulo}</h3>
              <p>{miracle.texto}</p>
            </div>
          ))}
        </Section>
      )}
      {saint.comoReconhecer && (
        <Section title="Como reconhecer a imagem">
          <p>{saint.comoReconhecer}</p>
        </Section>
      )}
    </>
  )
}

function Tie({ id }: { readonly id: string }) {
  const { open } = useApp()
  const tie = use(loadStories()).get(id)?.laco
  return tie ? <TieCard tie={tie} onOpen={(saintId) => open({ kind: 'santo', id: saintId })} /> : null
}

function Summary({ saint }: { readonly saint: Saint }) {
  const art = paintingOf(saint)
  return (
    <Section title="Em poucas palavras">
      <p>{saint.resumo}</p>
      <dl className="saint-facts">
        <div>
          <dt>Festa</dt>
          <dd>{saint.dataFesta}</dd>
        </div>
        {saint.padroeiro && (
          <div>
            <dt>Padroado</dt>
            <dd>{saint.padroeiro}</dd>
          </div>
        )}
      </dl>
      {saint.nota && <p className="saint-note">{saint.nota}</p>}
      {art && <ArtCredit art={art} />}
    </Section>
  )
}

function Sources({ sources }: { readonly sources: readonly string[] }) {
  if (sources.length === 0) return null
  return (
    <details className="saint-section sources">
      <summary>Fontes ({sources.length})</summary>
      <ul className="saint-sources">
        {sources.map((source) => (
          <li key={source}>
            <SourceText source={source} />
          </li>
        ))}
      </ul>
    </details>
  )
}

function SaintNovena({ id }: { readonly id: string }) {
  const { open } = useApp()
  const novena = novenaOfSaint(id)
  return novena ? <NovenaCard novena={novena} label={`Rezar por ${novenaDays(novena.id)}`} onOpen={() => open({ kind: 'oracao', id: novena.id })} /> : null
}

export function SaintPage({ saint }: { readonly saint: Saint }) {
  const cover = coverOf(saint.id)
  if (!cover) throw new Error(`Santo sem capa: ${saint.id}`)
  return (
    <article className="page saint-page" style={lightOf(paintingOf(saint))}>
      <SaintCover saint={saint} cover={cover} />
      <Story saint={saint} />
      {saint.oracao && (
        <section className="saint-prayer-card">
          <p className="day-section-label">Oração</p>
          <p className="saint-prayer">{saint.oracao}</p>
        </section>
      )}
      <SaintNovena id={saint.id} />
      <Suspense fallback={null}>
        <Tie id={saint.id} />
      </Suspense>
      <Summary saint={saint} />
      <Sources sources={saint.fontes} />
    </article>
  )
}
