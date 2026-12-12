import type { ReactNode } from 'react'
import { SourceText } from './ui/SourceText'
import { IMAGES } from '../content/images'
import type { Saint } from '../saints/types'
import { ArchImage } from './ui/ArchImage'
import { PageHeader } from './ui/PageHeader'
import { SaveButton } from './ui/SaveButton'

function Section({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section className="saint-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Story({ saint }: { readonly saint: Saint }) {
  return (
    <>
      <Section title="A história">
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

export function SaintPage({ saint }: { readonly saint: Saint }) {
  const arte = IMAGES[saint.id]
  return (
    <article className="page saint-page">
      <PageHeader showBack eyebrow={`Festa em ${saint.dataFesta}`} title={saint.nome} intro={saint.subtitulo} action={<SaveButton type="santo" id={saint.id} />} />
      {arte && <ArchImage art={arte} className="saint-art" credit />}
      <p className="saint-lead">{saint.resumo}</p>
      <dl className="saint-facts">
        <div>
          <dt>Festa</dt>
          <dd>{saint.dataFesta}</dd>
        </div>
        {saint.padroeiro && (
          <div>
            <dt>Padroeiro de</dt>
            <dd>{saint.padroeiro}</dd>
          </div>
        )}
      </dl>
      <Story saint={saint} />
      {saint.oracao && (
        <section className="saint-prayer-card">
          <p className="day-section-label">Oração</p>
          <p className="saint-prayer">{saint.oracao}</p>
        </section>
      )}
      {saint.nota && <p className="saint-note">{saint.nota}</p>}
      {saint.fontes.length > 0 && (
        <details className="saint-section sources">
          <summary>Fontes ({saint.fontes.length})</summary>
          <ul className="saint-sources">
            {saint.fontes.map((fonte) => (
              <li key={fonte}>
                <SourceText source={fonte} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  )
}
