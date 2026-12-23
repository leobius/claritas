import { callLink, helpLine } from '../../help'
import type { HelpLineId } from '../../help/types'

export function HelpButtons({ ids }: { readonly ids: readonly HelpLineId[] }) {
  const lines = ids.flatMap((id) => helpLine(id) ?? [])
  if (lines.length === 0) return null
  return (
    <ul className="help-lines" aria-label="Alguém para conversar agora">
      {lines.map((line) => (
        <li key={line.id}>
          <a className="help-line" href={line.site ?? callLink(line)} target={line.site ? '_blank' : undefined} rel="noreferrer">
            <strong>
              {!line.site && <b>Ligar {line.telefone}</b>}
              {line.nome}
            </strong>
            <small>
              {line.paraQue} {line.horario}
              {line.site && <span className="only-heard"> Abre fora do aplicativo.</span>}
            </small>
          </a>
        </li>
      ))}
    </ul>
  )
}
