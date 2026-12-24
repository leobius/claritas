import type { Chant } from '../../chants/types'

export function SongCredit({ song: { interprete, licenca, fonte } }: { readonly song: Chant }) {
  return (
    <p className="source">
      Gravação: {interprete} · {licenca} ·{' '}
      <a className="source-link" href={fonte} target="_blank" rel="noopener noreferrer">
        ver a origem
      </a>
    </p>
  )
}
