import { useState } from 'react'
import { fromIsoKey } from '../../liturgy/dates'
import { longDate } from '../../liturgy/labels'
import { NOTE_FIELDS, searchNotes, type MassNote } from '../../storage/notes'
import { SearchField } from '../ui/SearchField'

interface Props {
  readonly notes: readonly MassNote[]
  readonly current: string
  readonly onOpen: (date: string) => void
}

const label = (date: string) => longDate(fromIsoKey(date))

export function PastNotes({ notes, current, onOpen }: Props) {
  const [query, setQuery] = useState('')
  const found = searchNotes(notes, query, label)
  return (
    <section className="panel" aria-labelledby="past-notes-title">
      <h2 id="past-notes-title" className="panel-title">Todas as anotações</h2>
      {notes.length === 0 ? (
        <p className="card-text">Ainda não há anotações. O que você escrever acima aparece aqui, pela data.</p>
      ) : (
        <>
          <SearchField value={query} onChange={setQuery} placeholder="Buscar nas anotações" />
          <ul className="list compact">
            {found.map((note) => {
              const preview = NOTE_FIELDS.map((field) => note[field]).find((text) => text.trim().length > 0) ?? ''
              return (
                <li key={note.date}>
                  <button type="button" className={note.date === current ? 'list-item is-current' : 'list-item'} onClick={() => onOpen(note.date)}>
                    <span>
                      <strong>{label(note.date)}</strong>
                      <small>{preview}</small>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          {found.length === 0 && <p className="card-text">Nenhuma anotação com “{query.trim()}”.</p>}
        </>
      )}
    </section>
  )
}
