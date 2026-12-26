import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import type { Page } from '../../navigation/routes'
import { excerptOf, spelledTerms } from '../../search/textSearch'

const PAGE = 20

export interface TextHit {
  readonly id: string
  readonly label: string
  readonly page: Page
}

interface Props<T> {
  readonly query: string
  readonly found: readonly T[] | undefined
  readonly hitOf: (item: T) => TextHit
  readonly hasFailed: boolean | undefined
  readonly unit: string
  readonly nothing: string
}

export function TextHits<T extends { readonly text: string }>({ query, found, hitOf, hasFailed, unit, nothing }: Props<T>) {
  const { open } = useApp()
  const [more, setMore] = useState({ query, shown: PAGE })
  const shown = more.query === query ? more.shown : PAGE
  const terms = useMemo(() => spelledTerms(query), [query])
  if (hasFailed) return <p className="card-text">O texto não abriu para a busca. Feche o app e abra de novo.</p>
  return (
    <section className="text-hits" aria-labelledby="no-texto" aria-busy={!found}>
      <h2 id="no-texto">No texto</h2>
      <p className={found ? 'only-heard' : 'card-text'} role="status">
        {found ? `${found.length} ${unit}` : 'Procurando'}
      </p>
      {found?.length === 0 && <p className="card-text">{nothing}</p>}
      <ul>
        {found?.slice(0, shown).map((item) => {
          const { id, label, page } = hitOf(item)
          return (
            <li key={id}>
              <button type="button" className="text-hit" onClick={() => open(page)}>
                <small>{label}</small>
                <span>{excerptOf(item.text, terms).map(({ text, isHit }, index) => (isHit ? <mark key={index}>{text}</mark> : text))}</span>
              </button>
            </li>
          )
        })}
      </ul>
      {found && found.length > shown && (
        <button type="button" className="button secondary" onClick={() => setMore({ query, shown: shown + PAGE })}>
          Mostrar mais
        </button>
      )}
    </section>
  )
}
