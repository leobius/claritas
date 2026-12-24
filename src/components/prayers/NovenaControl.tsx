import { useApp } from '../../app/context'
import { useShareText } from '../../share/useShareText'
import { messageFor } from '../../together/messages'
import { NOVENA_DAYS, novenaDay, novenaFor } from '../../storage/novenas'
import { fromIsoKey } from '../../liturgy/dates'
import { shortDate } from '../../liturgy/labels'
import { NovenaSquares } from '../home/NovenaProgress'

export function NovenaControl({ prayerId }: { readonly prayerId: string }) {
  const { novenas, todayKey, startNovena, stopNovena, prefs } = useApp()
  const { message, send } = useShareText()
  const progress = novenaFor(novenas, prayerId)
  const day = progress ? novenaDay(progress, todayKey) : 0
  const finished = day > NOVENA_DAYS
  return (
    <section className="card novena-control" aria-label="Acompanhar a novena">
      {!progress && <p className="card-text">Comece hoje e o app lembra em que dia você está, na página Hoje.</p>}
      {progress && !finished && (
        <>
          <p className="card-strong">{day < 1 ? `Começa em ${shortDate(fromIsoKey(progress.startDate))}` : `Hoje: Dia ${day} de ${NOVENA_DAYS}`}</p>
          <NovenaSquares day={Math.max(0, day)} />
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
          <button type="button" className="button primary" onClick={() => void send('Chamar para a novena', messageFor({ tipo: 'novena', novena: prayerId, inicio: progress.startDate, de: prefs.name }, { todayKey }))}>
            Chamar alguém para rezar junto
          </button>
        )}
        {progress && !finished && (
          <button type="button" className="button secondary" onClick={() => stopNovena(prayerId)}>
            Parar esta novena
          </button>
        )}
      </div>
      <p className="summary-note" role="status">
        {message}
      </p>
    </section>
  )
}
