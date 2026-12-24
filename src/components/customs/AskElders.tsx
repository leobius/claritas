import { useApp } from '../../app/context'
import type { Custom } from '../../customs/types'
import { useShareText } from '../../share/useShareText'
import { MEMORY_MAX, writeMemory } from '../../storage/memories'
import { Icon } from '../ui/Icon'

export function AskElders({ custom }: { readonly custom: Custom }) {
  const { memories, updateMemories } = useApp()
  const { message, send } = useShareText()
  const { id, nome, perguntaAosAvos } = custom
  return (
    <section className="panel intention-form ask-elders" aria-labelledby="ask-elders">
      <h2 id="ask-elders" className="panel-heading">Pergunte a quem viveu</h2>
      <p className="ask-elders-question">{perguntaAosAvos}</p>
      <button type="button" className="button secondary big" onClick={() => void send(nome, perguntaAosAvos)}>
        <Icon name="compartilhar" />
        Mandar a pergunta
      </button>
      <p className="summary-note" role="status">
        {message}
      </p>
      <label className="name-field">
        <span>O que contaram</span>
        <textarea rows={4} maxLength={MEMORY_MAX} value={memories[id] ?? ''} onChange={(event) => updateMemories((items) => writeMemory(items, id, event.target.value))} />
      </label>
      <p className="path-note">Fica guardado só neste aparelho e vai na cópia de segurança.</p>
    </section>
  )
}
