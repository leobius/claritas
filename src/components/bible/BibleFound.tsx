import { useMemo } from 'react'
import { useApp } from '../../app/context'
import { useLoaded } from '../../app/useLoaded'
import { chapterTitle, placeId } from '../../bible/books'
import { findVerses, loadReadyBible, type ReadyVerse } from '../../bible/find'
import { referencesIn, type BibleReference } from '../../bible/reference'
import { numbersIn, passageTitle } from '../../bible/verses'
import { findBooks } from '../../search/bibleItems'
import { useFollow } from '../../app/useFollow'
import { ReadingRow } from '../reading/ReadingRow'
import { TextHits, type TextHit } from '../reading/TextHits'

function titleOf({ place, verses }: BibleReference): string {
  return verses ? passageTitle({ place, verses: numbersIn(verses.join('-')) }) : chapterTitle(place)
}

function References({ references }: { readonly references: readonly BibleReference[] }) {
  const { open } = useApp()
  return (
    <ul className="reading-rows">
      {references.map((reference) => (
        <ReadingRow
          key={placeId(reference.place)}
          title={`Ir para ${titleOf(reference)}`}
          line={reference.note ?? 'Abrir no capítulo'}
          onClick={() => open({ kind: 'capitulo', id: placeId(reference.place), versiculo: reference.verses?.[0] })}
        />
      ))}
    </ul>
  )
}

function Books({ query }: { readonly query: string }) {
  const follow = useFollow()
  const books = useMemo(() => findBooks(query), [query])
  if (books.length === 0) return null
  return (
    <section aria-labelledby="nos-livros">
      <h2 id="nos-livros">Livros</h2>
      <ul className="reading-rows">
        {books.map(({ id, titulo, detalhe, leva }) => (
          <ReadingRow key={id} title={titulo} line={detalhe} onClick={() => follow(leva)} />
        ))}
      </ul>
    </section>
  )
}

function hitOf({ place, label }: ReadyVerse): TextHit {
  const verses = numbersIn(label)
  return { id: `${placeId(place)},${label}`, label: passageTitle({ place, verses }), page: { kind: 'capitulo', id: placeId(place), versiculo: verses[0] } }
}

function Words({ query }: { readonly query: string }) {
  const { value: ready, hasFailed } = useLoaded('tudo', loadReadyBible)
  const found = useMemo(() => ready && findVerses(query, ready), [query, ready])
  return <TextHits query={query} found={found} hitOf={hitOf} hasFailed={hasFailed} unit="versículos" nothing="Nenhum versículo com essas palavras. Tente uma palavra só." />
}

export function BibleFound({ query }: { readonly query: string }) {
  const references = useMemo(() => referencesIn(query), [query])
  if (references.length > 0) return <References references={references} />
  return (
    <>
      <Books query={query} />
      <Words query={query} />
    </>
  )
}
