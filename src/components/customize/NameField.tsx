import { useState } from 'react'
import { useApp } from '../../app/context'
import { setName } from '../../storage/preferences'

const NAME_MAX = 40

export function NameField() {
  const { prefs, updatePrefs } = useApp()
  // O rascunho guarda o que foi digitado (com espaços); o nome salvo é sempre a versão limpa.
  const [draft, setDraft] = useState(prefs.name)
  const change = (value: string) => {
    setDraft(value)
    updatePrefs((p) => setName(p, value))
  }
  return (
    <label className="name-field">
      <span>Como podemos chamar você? (opcional)</span>
      <input
        type="text"
        value={draft}
        maxLength={NAME_MAX}
        autoComplete="given-name"
        placeholder="Seu primeiro nome"
        onChange={(event) => change(event.target.value)}
        onBlur={() => setDraft(prefs.name)}
      />
    </label>
  )
}
