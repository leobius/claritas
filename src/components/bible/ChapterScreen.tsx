import { useMemo, useState } from 'react'
import { useApp } from '../../app/context'
import { useLoaded } from '../../app/useLoaded'
import { bookById, chapterTitle, neighbors, placeId, placeOf, testamentOf, type BiblePlace } from '../../bible/books'
import { BIBLE_NOTES } from '../../bible/notes'
import { otherPsalmNumber } from '../../bible/psalms'
import { loadBook } from '../../bible/text'
import type { Page } from '../../navigation/routes'
import { ReadingBar } from '../reading/ReadingBar'
import { EmptyState } from '../ui/EmptyState'
import { PageHeader } from '../ui/PageHeader'
import { BibleScreen } from './BibleScreen'
import { ChapterVerses } from './ChapterVerses'

interface ChapterProps {
  readonly place: BiblePlace
  readonly wanted: number | undefined
}

function ChapterText({ place, wanted }: ChapterProps) {
  const { value, hasFailed } = useLoaded(place.book, loadBook)
  if (hasFailed) return <EmptyState icon="aprender" title="O texto não abriu">Feche o app e abra de novo. Enquanto isso, procure na sua Bíblia: {chapterTitle(place)}.</EmptyState>
  if (!value) return <div className="gospel-text" aria-busy="true" />
  return <ChapterVerses place={place} verses={value[place.chapter - 1]} wanted={wanted} />
}

function Neighbor({ place, label, side }: { readonly place: BiblePlace; readonly label: string; readonly side: 'antes' | 'depois' }) {
  const { replace } = useApp()
  return (
    <button type="button" className="chapter-neighbor" data-side={side} onClick={() => replace({ kind: 'capitulo', id: placeId(place) })}>
      <small>{label}</small>
      <strong>{chapterTitle(place)}</strong>
    </button>
  )
}

function listOf(place: BiblePlace): { readonly label: string; readonly page: Page } {
  const isAlone = bookById(place.book)?.chapters === 1
  return isAlone ? { label: 'Livros', page: { kind: 'biblia' } } : { label: 'Capítulos', page: { kind: 'livro', id: place.book } }
}

function Chapter({ place, wanted }: ChapterProps) {
  const { bibleStop, replace } = useApp()
  const [isFirstTime] = useState(() => bibleStop === null)
  const { previous, next } = neighbors(place)
  const list = listOf(place)
  const other = place.book === 'Sl' ? otherPsalmNumber(place.chapter) : undefined
  const listButton = (
    <button type="button" className="button secondary small" onClick={() => replace(list.page)}>
      {list.label}
    </button>
  )
  return (
    <article className="page gospel-page">
      <PageHeader showBack eyebrow={testamentOf(place.book).title} title={chapterTitle(place)} intro={other && `Em outras Bíblias, ${other}.`} action={listButton} />
      <ReadingBar
        title={chapterTitle(place)}
        list={{ label: list.label, onOpen: () => replace(list.page) }}
        next={next && { label: chapterTitle(next), onOpen: () => replace({ kind: 'capitulo', id: placeId(next) }) }}
      />
      {isFirstTime && <p className="reading-hint">{BIBLE_NOTES.touch}</p>}
      <ChapterText place={place} wanted={wanted} />
      <nav className="chapter-nav" aria-label="Outros capítulos">
        {previous && <Neighbor place={previous} label="Anterior" side="antes" />}
        {next && <Neighbor place={next} label="Próximo" side="depois" />}
      </nav>
      <p className="reading-source">{BIBLE_NOTES.translation}</p>
    </article>
  )
}

export function ChapterScreen({ id, wanted }: { readonly id: string; readonly wanted?: number }) {
  const place = useMemo(() => placeOf(id), [id])
  return place ? <Chapter place={place} wanted={wanted} /> : <BibleScreen />
}
