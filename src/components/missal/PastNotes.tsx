import { fromIsoKey } from '../../liturgy/dates'
import { longDate } from '../../liturgy/labels'
import { NOTE_FIELDS, type MassNote } from '../../storage/notes'

interface Props {
  readonly notes: readonly MassNote[]
  readonly current: string
  readonly onOpen: (date: string) => void
}

export function PastNotes({ notes, current, onOpen }: Props) {
  if (notes.length === 0) return null
  return (
    <section className="panel" aria-labelledby="past-notes-title">
      <h2 id="past-notes-title" className="panel-title">Anotações anteriores</h2>
      <ul className="list">
        {notes.map((note) => {
          const preview = NOTE_FIELDS.map((field) => note[field]).find((text) => text.trim().length > 0) ?? ''
          return (
            <li key={note.date}>
              <button type="button" className={note.date === current ? 'list-item is-current' : 'list-item'} onClick={() => onOpen(note.date)}>
                <strong>{longDate(fromIsoKey(note.date))}</strong>
                <small>{preview}</small>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
