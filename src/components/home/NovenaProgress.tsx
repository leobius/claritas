import { NOVENA_DAYS } from '../../storage/novenas'

export function NovenaSquares({ day }: { readonly day: number }) {
  return (
    <span className="novena-squares" role="img" aria-label={`Dia ${Math.min(day, NOVENA_DAYS)} de ${NOVENA_DAYS}`}>
      {Array.from({ length: NOVENA_DAYS }, (_, i) => (
        <span key={i} className={i < day ? 'square is-done' : 'square'} />
      ))}
    </span>
  )
}
