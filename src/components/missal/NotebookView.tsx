import { useApp } from '../../app/context'
import { fromIsoKey } from '../../liturgy/dates'
import { longDate } from '../../liturgy/labels'
import { deleteNote, loadNotes, noteFor, pastNotes, persistNotes, updateNote } from '../../storage/notes'
import { usePersisted } from '../../storage/usePersisted'
import { DayPicker } from './DayPicker'
import { Notebook } from './Notebook'
import { PastNotes } from './PastNotes'

interface Props {
  readonly dateKey: string
  readonly onChangeDate: (key: string) => void
}

export function NotebookView({ dateKey, onChangeDate }: Props) {
  const { todayKey } = useApp()
  const [book, setBook] = usePersisted(loadNotes, persistNotes)
  const note = noteFor(book, dateKey)
  const remove = () => {
    if (window.confirm(`Apagar as anotações de ${longDate(fromIsoKey(dateKey)).toLowerCase()}?`)) setBook((b) => deleteNote(b, dateKey))
  }
  return (
    <>
      <p className="page-intro">Cada anotação fica guardada neste aparelho, pela data da Missa. Volte aqui quando quiser para reler.</p>
      <DayPicker dateKey={dateKey} todayKey={todayKey} onChange={onChangeDate} />
      <Notebook
        note={note}
        onChange={(field, value) => setBook((b) => updateNote(b, dateKey, field, value))}
        onDelete={note.updatedAt ? remove : undefined}
      />
      <PastNotes notes={pastNotes(book)} current={dateKey} onOpen={onChangeDate} />
    </>
  )
}
