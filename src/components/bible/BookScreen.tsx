import { useApp } from '../../app/context'
import { bookById, bookTitle, placeId, testamentOf, type BibleBook } from '../../bible/books'
import { BIBLE_NOTES } from '../../bible/notes'
import { PageHeader } from '../ui/PageHeader'
import { BibleScreen } from './BibleScreen'

function Chapters({ book }: { readonly book: BibleBook }) {
  const { bibleStop, open } = useApp()
  const current = bibleStop?.book === book.id ? bibleStop.chapter : undefined
  return (
    <ol className="chapter-grid" aria-label="Capítulos">
      {Array.from({ length: book.chapters }, (_, index) => index + 1).map((chapter) => (
        <li key={chapter}>
          <button
            type="button"
            className="chapter-number"
            aria-label={`Capítulo ${chapter}${chapter === current ? ', onde você parou' : ''}`}
            data-current={chapter === current || undefined}
            onClick={() => open({ kind: 'capitulo', id: placeId({ book: book.id, chapter }) })}
          >
            {chapter}
          </button>
        </li>
      ))}
    </ol>
  )
}

export function BookScreen({ id }: { readonly id: string }) {
  const book = bookById(id)
  if (!book) return <BibleScreen />
  return (
    <div className="page bible-page">
      <PageHeader showBack eyebrow={testamentOf(id).title} title={bookTitle(id)} intro={id === 'Sl' ? BIBLE_NOTES.psalms : undefined} />
      <Chapters book={book} />
    </div>
  )
}
