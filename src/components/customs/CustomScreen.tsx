import { useApp } from '../../app/context'
import { customById } from '../../customs'
import { customArt, customFocus } from '../../customs/art'
import type { CustomOrigin } from '../../customs/types'
import { prayerById } from '../../prayers'
import { ArtCredit } from '../ui/ArtCredit'
import { PageHeader } from '../ui/PageHeader'
import { SourceText } from '../ui/SourceText'
import { AskElders } from './AskElders'

const ORIGINS: Readonly<Record<CustomOrigin, string>> = {
  igreja: 'Está nos livros da Igreja',
  povo: 'Devoção e festa do povo',
  casa: 'Costume de família',
}

function Part({ title, text }: { readonly title: string; readonly text: string }) {
  return (
    <section className="custom-part">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  )
}

export function CustomScreen({ id }: { readonly id: string }) {
  const { open } = useApp()
  const custom = customById(id)
  if (!custom) throw new Error(`Costume sem texto: ${id}`)
  const art = customArt(id)
  const prayer = custom.oracaoId ? prayerById(custom.oracaoId) : undefined
  return (
    <article className="page custom-page">
      <PageHeader showBack eyebrow={custom.quando} title={custom.nome} />
      {art && (
        <figure className="custom-art">
          <img src={art.arquivo} alt={art.mostra} style={{ objectPosition: customFocus(art) }} />
          <ArtCredit art={art} />
        </figure>
      )}
      <p className="question-short">{custom.chamada}</p>
      <p className="custom-origin">{ORIGINS[custom.origem]}</p>
      <div className="question-answer">
        <p>{custom.oQueE}</p>
        {custom.noSeuDia && <p>{custom.noSeuDia}</p>}
      </div>
      <section className="custom-part">
        <h2>Como fazer</h2>
        <ol className="custom-steps">
          {custom.comoFazer.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {prayer && (
          <button type="button" className="button primary big" onClick={() => open({ kind: 'oracao', id: prayer.id })}>
            {prayer.titulo}
          </button>
        )}
      </section>
      <Part title="De onde vem" text={custom.deOndeVem} />
      {custom.ondeVive && <Part title="Onde ainda se vive" text={custom.ondeVive} />}
      {custom.cuidado && (
        <section className="question-honest">
          <h2>Um cuidado</h2>
          <p>{custom.cuidado}</p>
        </section>
      )}
      <AskElders custom={custom} />
      <details className="path-sources">
        <summary>Fontes</summary>
        <ul>
          {custom.fontes.map((source) => (
            <li key={source}>
              <SourceText source={source} />
            </li>
          ))}
        </ul>
      </details>
    </article>
  )
}
