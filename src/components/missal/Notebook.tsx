import { NOTE_FIELDS, type MassNote, type NoteField } from '../../storage/notes'
import { Icon } from '../ui/Icon'

const FIELD_INFO: Readonly<Record<NoteField, { readonly label: string; readonly hint: string }>> = {
  antes: { label: 'Antes da Santa Missa', hint: 'Uma intenção, algo para entregar, como você chega hoje.' },
  durante: { label: 'Durante a Santa Missa', hint: 'Uma frase das leituras ou da homilia que ficou.' },
  depois: { label: 'Depois da Santa Missa', hint: 'O que levar para a semana. Um propósito pequeno.' },
}

interface Props {
  readonly note: MassNote
  readonly onChange: (field: NoteField, value: string) => void
  readonly onDelete?: () => void
  readonly saveFailed?: boolean
}

function savedLabel(updatedAt: string): string {
  if (!updatedAt) return 'Escreva e o caderno guarda sozinho'
  const time = new Date(updatedAt)
  return `Salvo às ${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`
}

export function Notebook({ note, onChange, onDelete, saveFailed = false }: Props) {
  return (
    <section className="panel notebook" aria-labelledby="notebook-title">
      <div className="notebook-head">
        <h2 id="notebook-title" className="panel-title">Caderno da Santa Missa</h2>
        {saveFailed ? (
          <p className="save-state is-failed" role="alert">
            Não foi possível salvar neste aparelho
          </p>
        ) : (
          <p className={note.updatedAt ? 'save-state is-saved' : 'save-state'} role="status">
            {note.updatedAt && <Icon name="check" />}
            {savedLabel(note.updatedAt)}
          </p>
        )}
      </div>
      {NOTE_FIELDS.map((field) => (
        <label key={field} className="note-field">
          <span className="note-label">{FIELD_INFO[field].label}</span>
          <textarea rows={3} value={note[field]} placeholder={FIELD_INFO[field].hint} onChange={(event) => onChange(field, event.target.value)} />
        </label>
      ))}
      {onDelete && (
        <button type="button" className="button secondary small delete-note" onClick={onDelete}>
          Apagar as anotações deste dia
        </button>
      )}
    </section>
  )
}
