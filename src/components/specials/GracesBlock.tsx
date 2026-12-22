import { useState } from 'react'
import { useApp } from '../../app/context'
import type { ActiveSpecial } from '../../specials'
import type { SpecialBlock } from '../../specials/types'
import { appendToNote, loadNotes, persistNotes } from '../../storage/notes'

const HINTS = ['Uma pessoa', 'Algo que aprendi', 'Um dia que não quero esquecer'] as const
const EMPTY: readonly string[] = HINTS.map(() => '')

type Status = 'escrevendo' | 'guardado' | 'falhou'

const MESSAGE: Readonly<Record<Status, string>> = {
  escrevendo: '',
  guardado: 'Guardado no caderno do dia, na aba Missário. Só você pode ler.',
  falhou: 'Não foi possível salvar neste aparelho.',
}

interface Props {
  readonly block: Extract<SpecialBlock, { tipo: 'gracas' }>
  readonly active: ActiveSpecial
}

export function GracesBlock({ block, active }: Props) {
  const { todayKey } = useApp()
  const [graces, setGraces] = useState(EMPTY)
  const [status, setStatus] = useState<Status>('escrevendo')
  const written = graces.map((grace) => grace.trim()).filter(Boolean)
  const save = () => {
    const text = [`Graças de ${active.ano}:`, ...written.map((grace, index) => `${index + 1}. ${grace}`)].join('\n')
    const saved = persistNotes(appendToNote(loadNotes(), todayKey, 'depois', text))
    setStatus(saved ? 'guardado' : 'falhou')
    if (saved) setGraces(EMPTY)
  }
  return (
    <section className="panel" aria-labelledby="graces-title">
      <h2 id="graces-title" className="panel-heading">{block.titulo}</h2>
      <p className="special-text">{block.texto}</p>
      <div className="grace-fields">
        {HINTS.map((hint, index) => (
          <label key={hint} className={graces[index].trim() ? 'grace-field is-lit' : 'grace-field'}>
            <span className="grace-candle" aria-hidden="true" />
            <input
              type="text"
              value={graces[index]}
              placeholder={hint}
              aria-label={`Graça ${index + 1}: ${hint}`}
              maxLength={160}
              onChange={(event) => {
                setStatus('escrevendo')
                setGraces((current) => current.map((grace, i) => (i === index ? event.target.value : grace)))
              }}
            />
          </label>
        ))}
      </div>
      <button type="button" className="button primary wide" disabled={written.length === 0} onClick={save}>
        Guardar no meu caderno
      </button>
      <p className="special-hint" role="status">{MESSAGE[status]}</p>
    </section>
  )
}
