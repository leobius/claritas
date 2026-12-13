import { useState } from 'react'
import { useApp } from '../../app/context'
import { fromIsoKey } from '../../liturgy/dates'
import { longDate } from '../../liturgy/labels'
import { deleteNote, loadNotes, noteFor, pastNotes, persistNotes, updateNote } from '../../storage/notes'
import { usePersisted } from '../../storage/usePersisted'
import { ConfirmDialog } from '../ui/ConfirmDialog'
import { DayPicker } from './DayPicker'
import { Notebook } from './Notebook'
import { PastNotes } from './PastNotes'

interface Props {
  readonly dateKey: string
  readonly onChangeDate: (key: string) => void
}

export function NotebookView({ dateKey, onChangeDate }: Props) {
  const { todayKey } = useApp()
  const [book, setBook, saveFailed] = usePersisted(loadNotes, persistNotes)
  const [confirming, setConfirming] = useState(false)
  const note = noteFor(book, dateKey)
  const remove = () => {
    setBook((b) => deleteNote(b, dateKey))
    setConfirming(false)
  }
  return (
    <>
      <p className="page-intro">Cada anotação fica guardada neste aparelho, pela data da Missa. Volte aqui quando quiser para reler.</p>
      <DayPicker dateKey={dateKey} todayKey={todayKey} onChange={onChangeDate} />
      <Notebook
        note={note}
        onChange={(field, value) => setBook((b) => updateNote(b, dateKey, field, value))}
        saveFailed={saveFailed}
        onDelete={note.updatedAt ? () => setConfirming(true) : undefined}
      />
      <ConfirmDialog
        open={confirming}
        title={`Apagar as anotações de ${longDate(fromIsoKey(dateKey)).toLowerCase()}?`}
        confirmLabel="Apagar"
        onConfirm={remove}
        onCancel={() => setConfirming(false)}
      />
      <PastNotes notes={pastNotes(book)} current={dateKey} onOpen={onChangeDate} />
    </>
  )
}
