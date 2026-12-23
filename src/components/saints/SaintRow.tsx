import { useApp } from '../../app/context'
import { coverOf } from '../../saints/encontros'
import type { Saint } from '../../saints/types'
import { SaintFace } from './SaintFace'

interface Props {
  readonly saint: Saint
  readonly detail?: string
}

export function SaintRow({ saint, detail }: Props) {
  const { open } = useApp()
  const mark = detail ?? coverOf(saint.id)?.marcas[0] ?? saint.subtitulo
  return (
    <li>
      <button type="button" className="saint-row" onClick={() => open({ kind: 'santo', id: saint.id })}>
        <SaintFace saint={saint} />
        <span className="saint-row-text">
          <strong>{mark}</strong>
          <small>
            {saint.nome} · {saint.dataFesta}
          </small>
        </span>
      </button>
    </li>
  )
}
