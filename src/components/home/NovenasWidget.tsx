import { useApp } from '../../app/context'
import { prayerById } from '../../prayers'
import { NOVENA_DAYS, novenaDay, visibleNovenas } from '../../storage/novenas'
import { Icon } from '../ui/Icon'
import { NovenaSquares } from './NovenaProgress'
import { WidgetFrame } from './WidgetFrame'

export function NovenasWidget() {
  const { novenas, todayKey, open, selectTab } = useApp()
  const active = visibleNovenas(novenas, todayKey).filter((n) => prayerById(n.prayerId))
  const all = (
    <button type="button" className="button secondary small" onClick={() => selectTab('oracoes')}>
      Todas
    </button>
  )
  return (
    <WidgetFrame title="Suas novenas" meta={all}>
      {active.length === 0 ? (
        <p className="card-text">Uma novena são nove dias seguidos de oração por uma intenção. Escolha uma em Orações e comece quando quiser.</p>
      ) : (
        <div className="dotted-panel">
          {active.map((novena) => {
            const day = novenaDay(novena, todayKey)
            return (
              <button key={novena.prayerId} type="button" className="novena-card" onClick={() => open({ kind: 'oracao', id: novena.prayerId })}>
                <Icon name="oracoes" />
                <span>
                  <strong>{prayerById(novena.prayerId)?.titulo}</strong>
                  <small>{day > NOVENA_DAYS ? 'Concluída ontem. Deus seja louvado.' : `Hoje: Dia ${day}${day < NOVENA_DAYS ? ` · depois, Dia ${day + 1}` : ' · o último'}`}</small>
                  <NovenaSquares day={day} />
                </span>
              </button>
            )
          })}
        </div>
      )}
    </WidgetFrame>
  )
}
