import type { ReactNode } from 'react'
import { IMAGES } from '../content/images'
import type { Saint } from '../saints/types'

interface Props {
  readonly saint: Saint
  readonly onBack: () => void
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="saint-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function SaintPage({ saint, onBack }: Props) {
  const arte = IMAGES[saint.id]
  return (
    <article className="saint-page">
      <button type="button" className="back-button" onClick={onBack}>
        ‹ Voltar
      </button>
      {arte && (
        <figure className="saint-art">
          <img src={arte.arquivo} alt={arte.titulo} />
          <figcaption>
            {arte.titulo}, {arte.autor} ({arte.data}). {arte.licenca}.
          </figcaption>
        </figure>
      )}
      <header className="saint-header">
        <p className="saint-feast">Festa em {saint.dataFesta}</p>
        <h1>{saint.nome}</h1>
        <p className="saint-subtitle">{saint.subtitulo}</p>
      </header>
      <p className="saint-lead">{saint.resumo}</p>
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
