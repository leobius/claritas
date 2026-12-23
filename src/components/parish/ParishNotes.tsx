import { useApp } from '../../app/context'
import { PARISH_NOTES_MAX, writeParishNotes } from '../../storage/parish'

export function ParishNotes() {
  const { parish, updateParish } = useApp()
  return (
    <section className="panel parish-block">
      <label className="note-field">
        <span className="panel-title">As suas anotações</span>
        <textarea
          rows={9}
          value={parish.anotacoes}
          maxLength={PARISH_NOTES_MAX}
          placeholder="O dia da confissão, o nome do padre, o grupo que você quer conhecer…"
          onChange={(event) => updateParish((current) => writeParishNotes(current, event.target.value))}
        />
      </label>
      <p className="path-note">Guarda sozinho, só neste aparelho.</p>
    </section>
  )
}
