import type { Speech } from '../../tridentine/types'

const WHO: Readonly<Record<Speech['quem'], string>> = { sacerdote: 'Sacerdote', resposta: 'Resposta', alternando: 'Alternando' }

export function Dialogue({ speeches }: { readonly speeches: readonly Speech[] }) {
  return (
    <ol className="dialogue">
      {speeches.map(({ quem, latim, portugues, nota }, index) => (
        <li key={index} className={`is-${quem}`}>
          <small>{nota ? `${WHO[quem]} · ${nota}` : WHO[quem]}</small>
          <p lang="la">{latim}</p>
          <p>{portugues}</p>
        </li>
      ))}
    </ol>
  )
}
