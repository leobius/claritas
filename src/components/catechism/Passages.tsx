import { useApp } from '../../app/context'
import { useLoaded } from '../../app/useLoaded'
import { loadBook, type BookText } from '../../bible/text'
import { passageLabel, passagePlace, passageVerses } from '../../catechism/passages'
import type { Passage } from '../../catechism/text'
import { Icon } from '../ui/Icon'

const SEPARATOR = '|'

async function loadBooks(ids: string): Promise<ReadonlyMap<string, BookText>> {
  const books = ids.split(SEPARATOR)
  const texts = await Promise.all(books.map(loadBook))
  return new Map(books.map((book, index) => [book, texts[index]]))
}

function PassageItem({ passage, text }: { readonly passage: Passage; readonly text: BookText | undefined }) {
  const { open } = useApp()
  const place = passagePlace(passage)
  const quote = text && passageVerses(text, passage)
  return (
    <li>
      <button type="button" className="passage-place" onClick={() => open({ kind: 'capitulo', id: place.id, versiculo: place.verse })}>
        {passage.n && <sup>{passage.n}</sup>}
        {passageLabel(passage)}
        <Icon name="avancar" />
      </button>
      {quote && quote.verses.length > 0 && <p>{quote.verses.map(({ text: words }) => words).join(' ')}</p>}
      {quote && !quote.isWhole && <p className="passage-long">Toque para ler na Bíblia.</p>}
    </li>
  )
}

export function Passages({ passages }: { readonly passages: readonly Passage[] }) {
  const { value: books } = useLoaded([...new Set(passages.map(({ l }) => l))].join(SEPARATOR), loadBooks)
  return (
    <ul className="passage-list">
      {passages.map((passage) => (
        <PassageItem key={`${passage.n ?? ''}${passage.l}${passage.p}`} passage={passage} text={books?.get(passage.l)} />
      ))}
    </ul>
  )
}
