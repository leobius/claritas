import { useApp } from '../../app/context'
import { prayerById } from '../../prayers'
import { novenaLength } from '../../novenas/length'
import { novenaDay, visibleNovenas } from '../../storage/novenas'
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
            const length = novenaLength(novena.prayerId)
            return (
              <button key={novena.prayerId} type="button" className="novena-card" onClick={() => open({ kind: 'oracao', id: novena.prayerId })}>
                <Icon name="oracoes" />
                <span>
                  <strong>{prayerById(novena.prayerId)?.titulo}</strong>
                  <small>{day > length ? 'Concluída ontem. Deus seja louvado.' : `Hoje: Dia ${day}${day < length ? ` · depois, Dia ${day + 1}` : ' · o último'}`}</small>
                  <NovenaSquares day={day} length={length} />
                </span>
              </button>
            )
          })}
        </div>
      )}
    </WidgetFrame>
  )
}
