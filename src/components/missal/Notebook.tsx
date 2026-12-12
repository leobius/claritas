import { NOTE_FIELDS, type MassNote, type NoteField } from '../../storage/notes'

const FIELD_INFO: Readonly<Record<NoteField, { readonly label: string; readonly hint: string }>> = {
  antes: { label: 'Antes da Missa', hint: 'Uma intenção, algo para entregar, como você chega hoje.' },
  durante: { label: 'Durante a Missa', hint: 'Uma frase das leituras ou da homilia que ficou.' },
  depois: { label: 'Depois da Missa', hint: 'O que levar para a semana. Um propósito pequeno.' },
}

interface Props {
  readonly note: MassNote
  readonly onChange: (field: NoteField, value: string) => void
}

export function Notebook({ note, onChange }: Props) {
  return (
    <section className="panel notebook" aria-labelledby="notebook-title">
      <p className="eyebrow">Caderno</p>
      <h2 id="notebook-title" className="panel-heading">Anotações da Missa</h2>
      <p className="panel-intro">Salvas automaticamente, só neste aparelho.</p>
      {NOTE_FIELDS.map((field) => (
        <label key={field} className="note-field">
          <span className="note-label">{FIELD_INFO[field].label}</span>
          <textarea
            rows={3}
            value={note[field]}
            placeholder={FIELD_INFO[field].hint}
            onChange={(event) => onChange(field, event.target.value)}
          />
        </label>
      ))}
    </section>
  )
}
