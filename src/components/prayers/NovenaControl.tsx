import { useApp } from '../../app/context'
import { NOVENA_DAYS, novenaDay, novenaFor } from '../../storage/novenas'
import { NovenaSquares } from '../home/NovenaProgress'

export function NovenaControl({ prayerId }: { readonly prayerId: string }) {
  const { novenas, todayKey, startNovena, stopNovena } = useApp()
  const progress = novenaFor(novenas, prayerId)
  const day = progress ? novenaDay(progress, todayKey) : 0
  const finished = day > NOVENA_DAYS
  return (
    <section className="card novena-control" aria-label="Acompanhar a novena">
      {!progress && <p className="card-text">Comece hoje e o app lembra em que dia você está, na página Hoje.</p>}
      {progress && !finished && (
        <>
          <p className="card-strong">Hoje: Dia {day} de {NOVENA_DAYS}</p>
          <NovenaSquares day={day} />
        </>
      )}
      {finished && <p className="card-strong">Novena concluída. Que a intenção esteja nas mãos de Deus.</p>}
      <div className="button-row">
        {(!progress || finished) && (
          <button type="button" className="button primary" onClick={() => startNovena(prayerId)}>
            {finished ? 'Rezar de novo' : 'Começar a novena hoje'}
          </button>
        )}
        {progress && !finished && (
          <button type="button" className="button secondary" onClick={() => stopNovena(prayerId)}>
            Parar esta novena
          </button>
        )}
      </div>
    </section>
  )
}
