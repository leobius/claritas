export function NovenaSquares({ day, length }: { readonly day: number; readonly length: number }) {
  return (
    <span className="novena-squares" role="img" aria-label={`Dia ${Math.min(day, length)} de ${length}`}>
      {Array.from({ length }, (_, i) => (
        <span key={i} className={i < day ? 'square is-done' : 'square'} />
      ))}
    </span>
  )
}
