import { useApp } from '../../app/context'
import { setName } from '../../storage/preferences'

export function NameField() {
  const { prefs, updatePrefs } = useApp()
  return (
    <label className="name-field">
      <span>Como podemos chamar você? (opcional)</span>
      <input
        type="text"
        value={prefs.name}
        maxLength={40}
        autoComplete="given-name"
        placeholder="Seu primeiro nome"
        onChange={(event) => updatePrefs((p) => setName(p, event.target.value))}
      />
    </label>
  )
}
