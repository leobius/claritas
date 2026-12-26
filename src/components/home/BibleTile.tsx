import { chapterTitle } from '../../bible/books'
import { useApp } from '../../app/context'

const NUMBER_ALONE = / (?=\d+$)/

export function BibleTile() {
  const { bibleStop, open } = useApp()
  return (
    <button type="button" className="day-tile bible-tile" onClick={() => open({ kind: 'biblia' })}>
      <strong>Bíblia</strong>
      <span>{bibleStop ? `Você parou em ${chapterTitle(bibleStop).replace(NUMBER_ALONE, '\u00a0')}` : 'Os 73 livros'}</span>
    </button>
  )
}
