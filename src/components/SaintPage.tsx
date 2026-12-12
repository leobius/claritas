import type { ReactNode } from 'react'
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
      {saint.padroeiro && (
        <Section title="Padroeira de">
          <p>{saint.padroeiro}</p>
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
      <Story saint={saint} />
      {saint.oracao && (
        <Section title="Oração">
          <p className="saint-prayer">{saint.oracao}</p>
        </Section>
      )}
      {saint.nota && <p className="saint-note">{saint.nota}</p>}
      {saint.fontes.length > 0 && (
        <Section title="Fontes">
          <ul className="saint-sources">
            {saint.fontes.map((fonte) => (
              <li key={fonte}>{fonte}</li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  )
}
