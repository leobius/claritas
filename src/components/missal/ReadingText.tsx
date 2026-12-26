import { useApp } from '../../app/context'
import { useLoaded } from '../../app/useLoaded'
import { placeId } from '../../bible/books'
import { loadBook } from '../../bible/text'
import { bookName } from '../../missal/lectionary/citation'
import type { ReadingKind } from '../../missal/readings'
import type { Passage } from '../../missal/readings/passage'
import { joinNeighbors, passageVerses } from '../../missal/readings/text'
import { EmptyState } from '../ui/EmptyState'
import { PsalmVerses } from './PsalmVerses'
import { ReadingVerses } from './ReadingVerses'

function MissingText({ passage: { book, place, ranges } }: { readonly passage: Passage }) {
  const { open } = useApp()
  const chapter = ranges[0].from[0]
  const openBible = (
    <button type="button" className="button secondary" onClick={() => open({ kind: 'capitulo', id: placeId({ book, chapter }) })}>
      Abrir na Bíblia
    </button>
  )
  return (
    <EmptyState icon="missario" title="O texto não abriu" actions={openBible}>
      Procure na Bíblia: {bookName(book)} {place}.
    </EmptyState>
  )
}

const CLOSINGS: Readonly<Record<ReadingKind, readonly [said: string, answered: string] | undefined>> = {
  primeira: ['Palavra do Senhor.', 'Graças a Deus.'],
  salmo: undefined,
  segunda: ['Palavra do Senhor.', 'Graças a Deus.'],
  evangelho: ['Palavra da Salvação.', 'Glória a vós, Senhor.'],
}

function Closing({ kind }: { readonly kind: ReadingKind }) {
  const closing = CLOSINGS[kind]
  if (!closing) return null
  const [said, answered] = closing
  return (
    <p className="gospel-closing">
      {said}
      <strong>{answered}</strong>
    </p>
  )
}

export function ReadingText({ kind, passage }: { readonly kind: ReadingKind; readonly passage: Passage }) {
  const { value: text, hasFailed } = useLoaded(passage.book, loadBook)
  if (!text && !hasFailed) return <div className="gospel-text" aria-busy="true" />
  const groups = text && passageVerses(text, passage)
  if (!groups) return <MissingText passage={passage} />
  return (
    <>
      {kind === 'salmo' ? <PsalmVerses book={passage.book} groups={groups} /> : <ReadingVerses groups={joinNeighbors(groups)} />}
      <Closing kind={kind} />
    </>
  )
}
