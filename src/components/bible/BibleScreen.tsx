import { useDeferredValue, useState } from 'react'
import { useApp } from '../../app/context'
import { bookTitle, chapterTitle, placeId, testamentOf, TESTAMENTS, type BibleBook, type BookGroup } from '../../bible/books'
import { BIBLE_NOTES } from '../../bible/notes'
import { passageTitle } from '../../bible/verses'
import type { Page } from '../../navigation/routes'
import { HomeRow } from '../home/HomeRow'
import { Icon } from '../ui/Icon'
import { PageHeader } from '../ui/PageHeader'
import { SearchField } from '../ui/SearchField'
import { Segmented } from '../ui/Segmented'
import { BibleFound } from './BibleFound'

function pageOf({ id, chapters }: BibleBook): Page {
  return chapters === 1 ? { kind: 'capitulo', id: placeId({ book: id, chapter: 1 }) } : { kind: 'livro', id }
}

function Group({ group: { title, line, books } }: { readonly group: BookGroup }) {
  const { open } = useApp()
  const isAlone = books.length === 1
  return (
    <section className="book-group" aria-label={title}>
      {!isAlone && <h2>{title}</h2>}
      {!isAlone && <p>{line}</p>}
      <ul className="book-list" data-alone={isAlone || undefined}>
        {books.map((book) => (
          <li key={book.id}>
            <button type="button" className="book-name" onClick={() => open(pageOf(book))}>
              {bookTitle(book.id)}
              {isAlone && <small>{line}</small>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Shelves() {
  const { bibleStop, open } = useApp()
  const [testament, setTestament] = useState(() => testamentOf(bibleStop?.book ?? '').id)
  const shown = TESTAMENTS.find(({ id }) => id === testament) ?? TESTAMENTS[0]
  return (
    <>
      {bibleStop && <HomeRow media={<Icon name="aprender" />} label="Continuar de onde parou" title={bibleStop.verse ? passageTitle({ place: bibleStop, verses: [bibleStop.verse] }) : chapterTitle(bibleStop)} onClick={() => open({ kind: 'capitulo', id: placeId(bibleStop), versiculo: bibleStop.verse })} />}
      <Segmented label="Parte da Bíblia" options={TESTAMENTS.map(({ id, title }) => ({ id, label: title }))} value={shown.id} onChange={setTestament} />
      {shown.groups.map((group) => (
        <Group key={group.id} group={group} />
      ))}
    </>
  )
}

export function BibleScreen({ text = '' }: { readonly text?: string }) {
  const [query, setQuery] = useState(text)
  const wanted = useDeferredValue(query).trim()
  return (
    <div className="page bible-page">
      <PageHeader showBack title="Bíblia" intro={BIBLE_NOTES.intro} />
      <SearchField value={query} onChange={setQuery} placeholder="Uma palavra ou Jo 3,16" />
      {wanted.length > 1 ? <BibleFound query={wanted} /> : <Shelves />}
    </div>
  )
}
