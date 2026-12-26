import { useApp } from '../../app/context'
import { GROUP_NAMES, wordById } from '../../glossary'
import { wordImage } from '../../glossary/images'
import { livingLink } from '../../glossary/links'
import { PageHeader } from '../ui/PageHeader'
import { Sources } from '../ui/Sources'
import { GlossaryScreen } from './GlossaryScreen'
import { WordPicture } from './WordPicture'

function Part({ title, text }: { readonly title: string; readonly text?: string }) {
  if (!text) return null
  return (
    <section className="custom-part">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  )
}

function SeeAlso({ ids }: { readonly ids: readonly string[] }) {
  const { open } = useApp()
  return (
    <section className="custom-part">
      <h2>Veja também</h2>
      <div className="see-also">
        {ids.flatMap((id) => wordById(id) ?? []).map(({ id, termo }) => (
          <button key={id} type="button" className="filter-chip" onClick={() => open({ kind: 'palavra', id })}>
            {termo}
          </button>
        ))}
      </div>
    </section>
  )
}

export function WordScreen({ id }: { readonly id: string }) {
  const { open } = useApp()
  const word = wordById(id)
  if (!word) return <GlossaryScreen />
  const living = livingLink(id)
  const image = wordImage(id)
  return (
    <article className="page word-page">
      <PageHeader showBack eyebrow={GROUP_NAMES[word.grupo]} title={word.termo} />
      {word.pronuncia && <p className="word-sound">Fala-se {word.pronuncia}</p>}
      <p className="question-short">{word.curta}</p>
      {image && <WordPicture image={image} />}
      <Part title="O que é" text={word.oQueE} />
      <Part title="Na prática" text={word.uso} />
      <Part title="Para não confundir" text={word.confunde} />
      <Part title="De onde vem" text={word.origem} />
      {living && (
        <button type="button" className="button primary big" onClick={() => open(living.page)}>
          {living.titulo}
        </button>
      )}
      <SeeAlso ids={word.veja} />
      <Sources sources={word.fontes} />
    </article>
  )
}
