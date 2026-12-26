import { useApp } from '../../app/context'
import { placeId } from '../../bible/books'
import { BIBLE_NOTES } from '../../bible/notes'
import type { ReadingKind } from '../../missal/readings'
import type { Passage } from '../../missal/readings/passage'
import { bibleReference } from '../../missal/readings/text'

const TOBIT = 'Tb'

function notesOf(kind: ReadingKind, passage: Passage): readonly string[] {
  return [
    kind === 'salmo' ? 'Na Missa, todos repetem um refrão entre as estrofes.' : '',
    BIBLE_NOTES.translation,
    passage.isPartial ? 'A letra na citação marca meio versículo. Aqui ele aparece inteiro.' : '',
    passage.isRenumbered ? `Na Bíblia do app, este trecho está em ${bibleReference(passage)}.` : '',
    passage.book === TOBIT ? 'O livro de Tobias chegou até nós em mais de uma versão antiga. A da Ave-Maria conta as mesmas cenas com outras palavras.' : '',
  ].filter(Boolean)
}

export function ReadingNotes({ kind, passage }: { readonly kind: ReadingKind; readonly passage: Passage }) {
  const { open } = useApp()
  const [chapter, verse] = passage.ranges[0].from
  return (
    <footer className="reading-notes">
      <p className="reading-source">{notesOf(kind, passage).join(' ')}</p>
      <button type="button" className="button secondary small" onClick={() => open({ kind: 'capitulo', id: placeId({ book: passage.book, chapter }), versiculo: verse })}>
        Ver na Bíblia
      </button>
    </footer>
  )
}
